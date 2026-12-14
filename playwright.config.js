const { defineConfig } = require('@playwright/test');

const baseURL = 'http://127.0.0.1:3019';
module.exports = defineConfig({
  testDir: './tests',
  webServer: {
    command: 'node dev-server.js',
    env: { PORT: '3019' },
    url: baseURL
  },
  use: { baseURL, browserName: 'chromium' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'phone', use: { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true } }
  ]
});
