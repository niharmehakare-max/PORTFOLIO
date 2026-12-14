const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ context, baseURL }) => {
  // Keep browser tests local and independent of WebGL hardware and personal accounts.
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL) return route.abort();
    if (url.pathname === '/js/lazy-3d-loader.js') {
      return route.fulfill({ contentType: 'text/javascript', body: '' });
    }
    if (url.pathname === '/api/spotify') return route.fulfill({ json: { configured: false } });
    return route.continue();
  });
});

test('chapter links, history, focus and close', async ({ page, isMobile }) => {
  await page.goto('/?preview=1');
  const trigger = page.locator(isMobile ? '#nav-mobile-toggle' : '#nav-about-btn');
  await trigger.click();
  if (isMobile) {
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await page.locator('#mob-nav-about-btn').click();
  }
  await expect(page.locator('#about-overlay')).toBeFocused();
  await page.locator('#about-scroll').evaluate(el => { el.scrollTop = 600; });
  const bar = page.locator('#about-overlay .chapter-bar');
  if (isMobile) await bar.locator('select').selectOption('experience');
  else await bar.getByRole('button', { name: 'Experience' }).click();
  await expect(page).toHaveURL(/#experience$/);
  await page.locator('.work-entry').first().click();
  await expect(page.locator('#paper-exp-modal')).toBeVisible();
  await page.goBack();
  await expect(page.locator('#paper-exp-modal')).toBeHidden();
  await expect(page.locator('#about-scroll')).toHaveJSProperty('scrollTop', 600);
  await page.goForward();
  await expect(page.locator('#experience-overlay')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL('/?preview=1');
  await expect(trigger).toBeFocused();
});

test('number shortcuts and direct links agree', async ({ page }) => {
  await page.goto('/');
  const names = ['about', 'projects', 'experience', 'gaming', 'music', 'contact'];
  for (const [index, name] of names.entries()) {
    await page.keyboard.press(String(index + 1));
    await expect(page).toHaveURL('/#' + name);
    await expect(page.locator('.about-overlay.active')).toHaveAttribute('aria-label', new RegExp(name, 'i'));
    await expect(page.locator('.about-overlay.active')).toHaveCSS('opacity', '1');
  }
  await page.reload();
  await expect(page.locator('#contact-overlay')).toBeVisible();
});

test('project search includes hidden build notes and archived work', async ({ page }) => {
  await page.goto('/#projects');
  const query = page.getByRole('searchbox');
  const results = page.locator('#projects-scroll article:visible');
  const total = await results.count();
  await query.fill('groq neo4j');
  await expect(results).toHaveCount(1);
  await expect(results).toContainText('ARCHITECH');
  await query.fill('segformer');
  await expect(results).toContainText('Route Resilience');
  await query.fill('no-such-tool');
  await expect(page.locator('.project-empty')).toBeVisible();
  await query.press('Escape');
  await expect(results).toHaveCount(total);
  await query.pressSequentially('7/12');
  await expect(query).toHaveValue('7/12');
  await page.getByRole('button', { name: 'Clear' }).click();
  await page.getByText('Jump to project').click();
  await page.locator('.project-index a[href="#prj-sec-2"]').click();
  await expect(page.locator('#prj-sec-2 details')).toHaveJSProperty('open', true);
});

test('contact copies only the address and supports manual selection', async ({ page }) => {
  await page.goto('/#contact');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async text => { window.copiedText = text; } }
    });
  });
  const address = (await page.locator('.letter-address').getAttribute('href')).slice(7);
  const copy = page.getByRole('button', { name: 'Copy email address' });
  await copy.press('Enter');
  await expect(page.locator('#copy-result')).toHaveText('Email copied');
  expect(await page.evaluate(() => window.copiedText)).toBe(address);
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined }); });
  await copy.click();
  expect(await page.evaluate(() => getSelection().toString())).toBe(address);
});
