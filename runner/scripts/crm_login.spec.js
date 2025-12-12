import { test } from '@playwright/test';


test('crm login demo', async ({ page }) => {
await page.goto('https://crm.shikho.dev/signin');
await page.waitForTimeout(10000);
// This is just a demo - replace with your real CRM steps
await page.screenshot({ path: 'login-shot.png' });
});