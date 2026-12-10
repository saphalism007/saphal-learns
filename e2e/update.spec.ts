import { expect, test, type Page } from '@playwright/test';

/*
  Version tally and updates. The local preview build checks version.json
  like the live site does; these tests swap in a "newer" version.json to
  see what the app does when a new build is published.
*/

async function skipWelcome(page: Page) {
  // No setup questions: the app opens straight in. Today is the daily start.
  await page.goto('./#/today');
  await expect(page.getByRole('heading', { level: 1, name: 'What should I do today?' })).toBeVisible();
}

function countReloads(page: Page) {
  const n = { loads: 0 };
  page.on('load', () => n.loads++);
  return n;
}

const NEWER = { version: '9.9.9', build: 'test999', builtAt: '2026-12-10T12:00:00.000Z' };

async function publishNewer(page: Page) {
  await page.route('**/version.json*', (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify(NEWER) }));
  // The app checks on focus, on return and every minute. Focus triggers it now.
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
}

test('shows its version and build, matched with the server', async ({ page }) => {
  await skipWelcome(page);
  const server = await (await page.request.get('./version.json')).json();
  expect(server.build, 'version.json carries a build code').toBeTruthy();
  await page.goto('./#/settings?tab=about');
  await expect(page.getByText('Matched: this app is the version on the server.')).toBeVisible();
  await expect(page.locator('main').getByText(`Version ${server.version} (${server.build})`).first()).toBeVisible();
});

test('a newer build installs straight away, once, and keeps your data', async ({ page }) => {
  await skipWelcome(page);
  await page.goto('./#/clients?add=1');
  await page.getByLabel('Business or firm name').fill('Fictional Update Test LLC');
  await page.getByRole('dialog').getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Fictional Update Test LLC').first()).toBeVisible();

  const n = countReloads(page);
  await publishNewer(page); // no wait for the save debounce: the update saves first
  await expect.poll(() => n.loads, { timeout: 8000 }).toBe(1);

  // Still "outdated" after the reload (the fake server copy never changes):
  // no second automatic reload, and the bar offers Update now.
  await expect(page.getByText('Version 9.9.9 (test999) is ready.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Update now' }).first()).toBeVisible();
  await page.waitForTimeout(3000);
  expect(n.loads).toBe(1);
  await expect(page.getByText('Fictional Update Test LLC').first()).toBeVisible();
});

test('an update waits while you type and installs when you stop', async ({ page }) => {
  await skipWelcome(page);
  await page.goto('./#/work/analyzer');
  const box = page.locator('main textarea');
  await box.click();
  await box.pressSequentially('Monthly bookkeeping for a US firm');
  const n = countReloads(page);
  await publishNewer(page);
  await expect(page.getByText('Version 9.9.9 (test999) is ready. It installs when you finish typing.')).toBeVisible();
  await page.waitForTimeout(3000);
  expect(n.loads).toBe(0);
  await expect(box).toHaveValue('Monthly bookkeeping for a US firm');

  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await expect.poll(() => n.loads, { timeout: 8000 }).toBe(1);
});
