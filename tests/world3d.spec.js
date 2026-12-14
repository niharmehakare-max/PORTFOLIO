const { test, expect } = require('@playwright/test');

// Limit software rendering cost without changing the projects' CSS viewports.
test.use({ deviceScaleFactor: 0.7, launchOptions: { args: ['--enable-unsafe-swiftshader'] } });

test('explore the garden, follow routes and collect paper planes', async ({ page, baseURL, isMobile }) => {
  // Share one real scene across the checks. Building it on a software GPU is expensive.
  test.setTimeout(120_000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && /WebGLProgram|SHADER_ERROR|shader error/i.test(message.text())) {
      errors.push(message.text());
    }
  });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL) return route.abort();
    if (url.pathname.startsWith('/api/')) return route.fulfill({ json: {} });
    return route.continue();
  });
  await page.goto('/');
  await page.locator('#hero-3d-enter-btn').click();
  await page.waitForFunction(() => window.spatialWorld?.isFull3DMode && document.querySelector('.scene-ready'));
  const map = page.locator('#webgl-minimap-modal');
  const dock = page.locator('#webgl-hud-dock-toggle');
  const location = page.locator('#webgl-zone-pill');

  await test.step('travel and reset the camera in place', async () => {
    if (isMobile) await expect(page.locator('#joystick-base')).toBeVisible();
    await location.click();
    await expect(map.locator('[data-map-zone]')).toHaveCount(8);
    expect(await map.evaluate(el => el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight)).toBe(true);
    expect(await page.evaluate(() => spatialWorld.isPaused)).toBe(true);
    await map.locator('[data-map-zone=projects]').click();
    await expect(map).toBeHidden();
    const position = () => page.evaluate(() => spatialWorld.playerPos.toArray());
    const before = await position();
    await dock.click();
    await page.locator('#webgl-reset-cam').click();
    expect(await position()).toEqual(before);
    expect(await page.evaluate(() => spatialWorld.currentZone)).toBe('projects');
  });

  await test.step('pause, skip and leave the tour without leaving 3D', async () => {
    await dock.click();
    await page.locator('#webgl-tour-btn').click();
    await page.locator('#tour-pause').click();
    await page.locator('#tour-next').click();
    expect(await page.evaluate(() => spatialWorld.tourPaused && spatialWorld.currentZone !== 'projects')).toBe(true);
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => !spatialWorld.autoTourActive && spatialWorld.isFull3DMode)).toBe(true);
  });

  await test.step('guide a walk and keep photo mode clean', async () => {
    await page.keyboard.press('m');
    await map.locator('#map-walk').click();
    await map.locator('[data-map-zone=contact]').click();
    await expect(page.locator('.walk-guide')).toBeVisible();
    const markers = () => page.evaluate(() => [spatialWorld.trail.markers.visible, spatialWorld.planes.group.visible]);
    await dock.click();
    await page.locator('#webgl-photo-btn').click();
    expect(await markers()).toEqual([false, false]);
    await page.locator('#photo-close').click();
    expect(await markers()).toEqual([true, true]);
  });

  await test.step('recover from the river and return to the route on the bridge', async () => {
    const labels = await page.evaluate(() => {
      const w = spatialWorld;
      return [10, 0].map(x => {
        w.playerPos.set(x, 0, -51);
        w.trail.update();
        return w.trail.label.textContent;
      });
    });
    expect(labels[0]).toContain('Back to path');
    expect(labels[1]).toContain('Dock');
  });

  await test.step('complete and replay the hunt', async () => {
    await location.click();
    await map.locator('#find-plane').click();
    // Stop just inside pickup range before the next timed location update.
    const first = await page.evaluate(() => {
      const w = spatialWorld;
      const goal = w.trail.goal;
      w.playerPos.set(goal.x + 1.9, goal.y, goal.z);
      w.isTransitioning = false;
      w.locationPending = true;
      w.nextLocationAt = Infinity;
      return goal.label;
    });
    await page.waitForFunction(() => spatialWorld.planes.found && !spatialWorld.trail.id);
    const places = await page.evaluate(() => {
      const w = spatialWorld;
      const visited = [];
      for (let i = 1; i < 4; i++) {
        w.planes.guide();
        if (w.trail.id !== 'plane' || !w.trail.markers.count) throw Error('Missing plane route');
        visited.push(w.trail.goal.label);
        w.playerPos.copy(w.trail.goal);
        w.updateLocation();
        w.trail.update();
      }
      return visited;
    });
    expect(new Set([first, ...places]).size).toBe(4);
    await location.click();
    await expect(map.locator('#find-plane small')).toHaveText('4/4');
    await map.getByRole('button', { name: /Play again/ }).click();
    expect(await page.evaluate(() => Number(localStorage.getItem(spatialWorld.planes.key)))).toBe(0);
  });

  await test.step('check every ordered pair of destinations against scene collision', async () => {
    const failures = await page.evaluate(() => {
      const w = spatialWorld;
      const failures = [];
      for (const from of w.zoneOrder) {
        for (const to of w.zoneOrder) {
          if (from === to) continue;
          w.navigateToZone(from);
          w.trail.start(to, to);
          const path = w.trail.line.getAttribute('d');
          if (!path || !w.trail.markers.count) failures.push({ from, to, reason: 'missing route' });
          else for (const segment of path.slice(1).split('L')) {
            const [x, z] = segment.split(' ').map(Number);
            const node = new THREE.Vector3(x, 0, z);
            w.resolvePlayerCollisions(node, w.getWalkableHeightAt(x, z, 1.5));
            if (Math.hypot(x - node.x, z - node.z) > .05) {
              failures.push({ from, to, x, z });
              break;
            }
          }
          w.playerPos.copy(w.destination(to).pos);
          w.trail.update();
          if (w.trail.id || w.trail.markers.visible) failures.push({ from, to, reason: 'arrival' });
        }
      }
      return failures;
    });
    expect(failures).toEqual([]);
  });
  await test.step('render the river in evening light and hide distant details', async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(() => {
      const w = spatialWorld;
      w.playerPos.set(0, 1, -50);
      w.playerYaw = Math.PI / 2;
      w.resetView();
      w.setTimeOfDay('night');
    });
    await page.waitForFunction(() => {
      const w = spatialWorld;
      return w.scenery.riverVisible && w.fireflyTime.value === 0 && w.fireflies.visible;
    }, null, { timeout: 15000 });
    const scenery = await page.evaluate(() => {
      const w = spatialWorld;
      const near = w.scenery.fish.filter(f => f.visible && f.position.y < 0).length;
      const modes = ['night', 'dusk', 'day'].map(mode => {
        w.setTimeOfDay(mode);
        return [w.fireflies.visible, w.lanternLight.value];
      });
      w.navigateToZone('hero');
      w.resetView();
      w.updateSceneBudget(true);
      const far = w.scenery.fish.filter(f => f.visible).length;
      return { near, far, modes };
    });
    expect(scenery.near).toBe(6);
    expect(scenery.far).toBe(0);
    expect(scenery.modes).toEqual([[true, 1], [true, .53], [false, 0]]);
  });
  expect(errors).toEqual([]);
});
