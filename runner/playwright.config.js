// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './runner/scripts',   // your test scripts folder
  use: {
    headless: false,             // set to false to see browser UI
    viewport: { width: 1680, height: 820 },
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },

  ],
});
