const { test, expect } = require('@playwright/test');

// Limit software rendering cost without changing the projects' CSS viewports.
test.use({ deviceScaleFactor: 0.7, launchOptions: { args: ['--enable-unsafe-swiftshader'] } });

test('explore the garden, follow routes and collect paper planes', async ({ page, baseURL, isMobile }) => {
  // Share one real scene across the checks. Building it on a software GPU is expensive.
  test.setTimeout(180_000);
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
    const detail = page.locator('#photo-detail');
    await expect(detail).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => spatialWorld.fullScenery && spatialWorld.controls.maxDistance === 120)).toBe(true);
    await detail.click();
    expect(await page.evaluate(() => spatialWorld.fullScenery)).toBe(false);

    // Observe the actual PNG snapshot before the lighter preview is restored.
    await page.evaluate(() => {
      const w = spatialWorld;
      const snapshot = w.canvas.toBlob;
      w.canvas.toBlob = function (...args) {
        w.canvas.toBlob = snapshot;
        window.fullAtShutter = w.distanceDetails.every(item => item.mesh.visible) &&
          w.foliageClusters.every(({ mesh }) => mesh.count === mesh.instanceMatrix.count) &&
          w.scenery.meadows.every(mesh => mesh.visible) && w.scenery.riverVisible;
        snapshot.apply(this, args);
      };
    });
    await page.locator('#photo-shutter').click();
    await expect(page.locator('#photo-save')).toBeVisible({ timeout: 45000 });
    expect(await page.evaluate(() => [window.fullAtShutter, spatialWorld.photoMode.file.type,
      spatialWorld.fullScenery])).toEqual([true, 'image/png', false]);
    await page.locator('#photo-retake').click();
    await expect(detail).toHaveAttribute('aria-pressed', 'false');
    await page.evaluate(() => {
      const w = spatialWorld;
      w.dojoArtReady = new Promise(resolve => { window.finishArt = resolve; });
      w.photoMode.capture();
    });
    await page.locator('#photo-close').click();
    await page.evaluate(() => window.finishArt());
    expect(await page.evaluate(() => [spatialWorld.controls.maxDistance, spatialWorld.isPaused,
      spatialWorld.photoMode.pending, spatialWorld.photoMode.file])).toEqual([12, false, null, null]);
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

  await test.step('wade across both banks and the shore without crossing rails', async () => {
    const result = await page.evaluate(() => {
      const w = spatialWorld;
      function walk(x, z, dx, dz, steps) {
        const pos = new THREE.Vector3(x, w.getWalkableHeightAt(x, z, 1), z);
        let depth = 0;
        for (let i = 0; i < steps; i++) {
          pos.x += dx;
          pos.z += dz;
          w.resolvePlayerCollisions(pos, pos.y);
          pos.y = w.getWalkableHeightAt(pos.x, pos.z, pos.y);
          depth = Math.max(depth, w.waterDepthAt(pos.x, pos.z, pos.y));
        }
        return { x: pos.x, z: pos.z, depth };
      }
      return {
        north: walk(6, -42, 0, -.12, 140),
        south: walk(-6, -58, 0, .12, 140),
        beach: walk(11, -76, 0, -.12, 100),
        bridge: walk(0, -50, .12, 0, 40),
        outside: walk(4, -50, -.12, 0, 40),
        pier: walk(0, -82, .12, 0, 40)
      };
    });
    expect(result.north.z).toBeLessThan(-57);
    expect(result.south.z).toBeGreaterThan(-43);
    expect(result.north.depth).toBeGreaterThan(.5);
    expect(result.south.depth).toBeGreaterThan(.5);
    expect(result.beach.z).toBeCloseTo(-88);
    expect(result.beach.depth).toBeGreaterThan(0);
    expect(result.bridge.x).toBeLessThan(1.95);
    expect(result.outside.x).toBeGreaterThan(1.95);
    expect(result.pier.x).toBeLessThan(1.82);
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
  await test.step('frame the dock past its arch and keep the boat reachable', async () => {
    const dock = await page.evaluate(() => {
      const w = spatialWorld;
      w.navigateToZone('contact');
      w.resetView();
      w.scene.updateMatrixWorld(true);
      const origin = new THREE.Vector3(1.8, 2, -84);
      const hits = [.26, 2.68].map(y => {
        const point = w.connectBoat.localToWorld(new THREE.Vector3(0, y, -.35));
        const ray = new THREE.Raycaster(origin, point.sub(origin).normalize());
        return ray.intersectObjects(w.clickableObjects, true)[0]?.object.userData.targetProject;
      });
      const beacon = [false, true, false].map(full => {
        w.updateSceneBudget(true, full);
        return w.scenery.beacon.visible;
      });
      return { eye: w.camera.position.z, player: w.playerPos.z, hits, beacon };
    });
    expect(dock.eye).toBeLessThan(-78.52);
    expect(dock.eye).toBeGreaterThan(dock.player);
    expect(dock.hits).toEqual(['connect_boat', 'connect_boat']);
    expect(dock.beacon).toEqual([true, true, true]);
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
  await test.step('restore terrain when the camera turns back from the sky', async () => {
    const ranges = await page.evaluate(() => {
      const w = spatialWorld;
      const ground = w.scene.children.find(o => o.geometry?.attributes.meadow);
      const camera = w.camera.clone();
      camera.position.set(0, 15, 0);
      const counts = [30, 0, 30].map(y => {
        camera.lookAt(0, y, .01);
        camera.updateMatrixWorld();
        w.scene.onBeforeRender(w.renderer, w.scene, camera);
        return ground.geometry.drawRange.count;
      });
      w.scene.onBeforeRender(w.renderer, w.scene, w.camera);
      return counts;
    });
    expect(ranges[0]).toBe(0);
    expect(ranges[1]).toBeGreaterThan(0);
    expect(ranges[2]).toBe(0);
  });
  expect(errors).toEqual([]);
});
