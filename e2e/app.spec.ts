import { expect, test, type Page } from '@playwright/test';

const ROUTES = ['/', '/today', '/roadmap', '/journeys', '/reviews', '/learn', '/learn/upwork', '/lesson/u-proposal', '/flashcards', '/glossary', '/notebook', '/lab', '/lab/lab-bankrec', '/software', '/certs', '/work', '/work/search', '/work/opportunities', '/work/analyzer', '/work/evaluator', '/network', '/outreach', '/linkedin', '/content', '/clients', '/analytics', '/business', '/strategy', '/services', '/markets', '/markets/us', '/niche', '/proposal', '/templates', '/portfolio', '/objections', '/interview', '/compliance', '/sops', '/contracts', '/delivery', '/capacity', '/staff', '/website', '/ideas', '/income', '/products', '/intel', '/earnings', '/earnings/invoices', '/card', '/pricing', '/simulator', '/recurring', '/resources', '/mentor', '/settings', '/search'];

async function skipWelcome(page: Page) {
  // No setup questions: the app opens straight in. Today is the daily start.
  await page.goto('./#/today');
  await expect(page.getByRole('heading', { level: 1, name: 'What should I do today?' })).toBeVisible();
}

test('opens straight in with no questions and your details built in', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('main h1').first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Skip, use these details' })).toHaveCount(0);
  await expect(page.getByText('About you')).toHaveCount(0);
  await page.goto('./#/today');
  await expect(page.getByText(/minutes planned/)).toBeVisible();
  await page.goto('./#/settings');
  await expect(page.locator('main input[value="saphalandassociates@gmail.com"]')).toBeVisible();
});

test('every screen renders without errors or sideways scrolling', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await skipWelcome(page);
  for (const r of ROUTES) {
    await page.goto(`./#${r}`);
    await expect(page.locator('main h1').first(), r).toBeVisible();
    await expect(page.getByText('This screen hit a problem'), r).toHaveCount(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `${r} scrolls sideways by ${overflow}px`).toBeLessThanOrEqual(1);
  }
  expect(errors).toEqual([]);
});

test('a lead is saved and survives a reload', async ({ page }) => {
  await skipWelcome(page);
  await page.goto('./#/clients?add=1');
  await page.getByLabel('Business or firm name').fill('Fictional Ledger Partners LLC');
  await page.getByRole('dialog').getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Fictional Ledger Partners LLC').first()).toBeVisible();
  await page.waitForTimeout(800); // storage is written after a short debounce
  await page.reload();
  await expect(page.getByText('Fictional Ledger Partners LLC').first()).toBeVisible();
});

test('the job analyzer reads a post on the device', async ({ page }) => {
  await skipWelcome(page);
  await page.goto('./#/work/analyzer');
  await page.locator('main textarea').fill('Need cheap bookkeeper at $3/hr. Contact me on WhatsApp, payment outside Upwork, unpaid test task first.');
  await expect(page.getByText('Skip', { exact: true })).toBeVisible();
});

test('mentor answers offline with no API key', async ({ page }) => {
  await skipWelcome(page);
  await page.goto('./#/mentor');
  await page.getByLabel('Question').fill('What should I charge?');
  await page.getByRole('button', { name: 'Ask' }).click();
  await expect(page.getByText(/Work out your floor/)).toBeVisible();
});

test('dark appearance is applied and remembered', async ({ page }) => {
  await skipWelcome(page);
  await page.goto('./#/settings?tab=prefs');
  await page.getByLabel('Appearance').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.waitForTimeout(800);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('setup screens, opened from Settings, fit the phone and show every chosen service', async ({ page }) => {
  await page.goto('./#/welcome');
  await page.getByRole('button', { name: 'Continue' }).click(); // About you
  await page.getByRole('button', { name: 'Continue' }).click(); // Time and skills
  // Skill rows: the five level buttons share one row width, the same on every row.
  const widths = await page.locator('[role="group"][aria-label]').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)));
  expect(new Set(widths).size, `skill rows widths ${widths}`).toBe(1);
  await page.getByRole('button', { name: 'Continue' }).click(); // Targets
  // Every default service is visible and shown as chosen, supervised ones marked.
  for (const name of ['Monthly bookkeeping', 'Bank reconciliation', 'Financial statement preparation', 'Audit documentation support']) {
    await expect(page.getByRole('button', { name: new RegExp(`^${name}`) })).toHaveAttribute('aria-pressed', 'true');
  }
  await expect(page.getByRole('button', { name: /^Audit documentation support/ })).toContainText('support role');
  await page.getByRole('button', { name: 'Continue' }).click(); // Start date
  const gap = await page.locator('input[type="date"]').evaluate((input) => {
    // The nearest bordered box around the field is the card it must stay inside.
    let el = input.parentElement;
    while (el && parseFloat(getComputedStyle(el).borderRightWidth) === 0) el = el.parentElement;
    const a = input.getBoundingClientRect();
    const b = el!.getBoundingClientRect();
    return Math.round(b.right - a.right);
  });
  expect(gap, 'date field stays inside its card').toBeGreaterThanOrEqual(0);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
