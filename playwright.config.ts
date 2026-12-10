import { defineConfig } from '@playwright/test';

/*
  Browser tests at the sizes of the owner's devices. These emulate screen
  size, touch and engine (WebKit is Safari's engine); they are not tests on
  the physical devices. Chromium projects use the installed Google Chrome.
*/
export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4175/', trace: 'off' },
  webServer: { command: 'npx vite preview --port 4175 --strictPort', url: 'http://localhost:4175/', reuseExistingServer: false, timeout: 60_000 },
  projects: [
    { name: 'iPhone 18 Pro Max size (WebKit)', use: { browserName: 'webkit', viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } },
    { name: 'iPad Pro 13 size (WebKit)', use: { browserName: 'webkit', viewport: { width: 1032, height: 1376 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
    { name: 'MacBook Pro 14 size (WebKit)', use: { browserName: 'webkit', viewport: { width: 1512, height: 982 }, deviceScaleFactor: 2 } },
    { name: 'Samsung A54 size (Chromium)', use: { browserName: 'chromium', channel: 'chrome', viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true } },
    { name: 'MacBook Pro 14 size (Chromium)', use: { browserName: 'chromium', channel: 'chrome', viewport: { width: 1512, height: 982 }, deviceScaleFactor: 2 } },
  ],
});
