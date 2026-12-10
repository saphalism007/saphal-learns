import { expect, test, type Page } from '@playwright/test';
import { PAGES } from '../src/lib/nav';

/* The frame every screen shares: Back, the search bar, the scroll rail and Top. */

const backBtn = (page: Page) => page.locator('header').getByRole('button', { name: 'Back', exact: true });
const searchBox = (page: Page) => page.getByRole('searchbox', { name: 'Search Saphal Learns' });

test('every screen except Home has Back in the top bar', async ({ page }) => {
  await page.goto('./#/');
  await expect(page.locator('main h1').first()).toBeVisible();
  await expect(backBtn(page)).toHaveCount(0);
  for (const p of PAGES.filter((x) => x.path !== '/')) {
    await page.evaluate((h) => (window.location.hash = h), p.path);
    await expect(backBtn(page), p.path).toBeVisible();
  }
});

test('Back returns to the screen you came from, at the place you left it', async ({ page }) => {
  await page.goto('./#/');
  await page.evaluate(() => (window.location.hash = '/learn'));
  await expect(page.locator('main h1')).toHaveText('Academy');
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(100);
  const left = await page.evaluate(() => window.scrollY);
  // Open a track (by its link's address, so nothing scrolls the page first).
  await page.evaluate(() => (window.location.hash = '/learn/upwork'));
  await expect(page.locator('main h1')).not.toHaveText('Academy');
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(5);
  await backBtn(page).click();
  await expect(page.locator('main h1')).toHaveText('Academy');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(left - 20);
  await backBtn(page).click();
  await expect(page).toHaveURL(/#\/$/);
});

test('Back on a screen opened directly goes to its parent, never out of the app', async ({ page }) => {
  await page.goto('./#/lesson/u-proposal');
  await expect(page.locator('main h1')).toBeVisible();
  await backBtn(page).click();
  await expect(page).toHaveURL(/#\/learn\/upwork$/);
  await backBtn(page).click();
  await expect(page).toHaveURL(/#\/learn$/);
  await backBtn(page).click();
  await expect(page).toHaveURL(/#\/$/);
});

test('search bar on every screen: instant results, filters, keyboard', async ({ page }) => {
  await page.goto('./#/clients');
  await searchBox(page).fill('bank rec');
  const results = page.locator('#search-results');
  await expect(results.getByRole('option').first()).toBeVisible();
  await results.getByRole('button', { name: /^Lesson \d+$/ }).click();
  const types = await results.getByRole('option').locator('.chip').allTextContents();
  expect(types.length).toBeGreaterThan(0);
  expect(new Set(types)).toEqual(new Set(['Lesson']));
  await searchBox(page).press('ArrowDown');
  await searchBox(page).press('Enter');
  await expect(page).toHaveURL(/#\/lesson\//);
  await expect(results).toHaveCount(0);
  // The search is remembered as a recent search.
  await searchBox(page).focus();
  await expect(page.locator('#search-results').getByRole('button', { name: 'bank rec' })).toBeVisible();
  await searchBox(page).press('Escape');
  await expect(page.locator('#search-results')).toHaveCount(0);
});

/* A finger on phones and tablets, the mouse elsewhere. */
async function pointer(page: Page, type: 'down' | 'move' | 'up', x: number, y: number) {
  if (test.info().project.use.hasTouch) {
    await page.locator('.scroll-rail').dispatchEvent(`pointer${type}`, { clientX: x, clientY: y, pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true });
  } else if (type === 'down') {
    await page.mouse.move(x, y);
    await page.mouse.down();
  } else if (type === 'move') await page.mouse.move(x, y, { steps: 4 });
  else {
    await page.mouse.move(x, y);
    await page.mouse.up();
  }
}

test('scroll rail: drag to move through a long screen, tap to jump, Top returns', async ({ page }) => {
  // The glossary is one of the longest screens.
  await page.goto('./#/glossary');
  await expect(page.locator('main h1')).toHaveText('Glossary');
  const rail = page.locator('.scroll-rail');
  // On phones the rail wakes when you scroll.
  await page.evaluate(() => window.scrollBy(0, 40));
  await expect(rail).toHaveCSS('opacity', '1');
  const box = (await rail.boundingBox())!;
  const max = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  const x = box.x + box.width / 2;
  // Drag the handle from the top to the bottom.
  const y0 = await page.evaluate(() => window.scrollY);
  const thumbTop = box.y + (box.height - 48) * (y0 / max);
  await pointer(page, 'down', x, thumbTop + 10);
  await pointer(page, 'move', x, box.y + box.height / 2);
  await expect(page.locator('.scroll-rail .bg-ink')).toBeVisible();
  await pointer(page, 'move', x, box.y + box.height + 40);
  await pointer(page, 'up', x, box.y + box.height + 40);
  // At the bottom (the page can shorten a little as the search row tucks away).
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight - window.scrollY)).toBeLessThan(5);
  expect(max).toBeGreaterThan(300);
  // Tap the top of the track, away from the handle, to jump there.
  await page.evaluate(() => window.scrollBy(0, -10));
  await pointer(page, 'down', x, box.y + 6);
  await pointer(page, 'up', x, box.y + 6);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(max * 0.1);
  // Back to top, shown once you are well down the screen.
  await expect(page.getByRole('button', { name: 'Back to top' })).toHaveCSS('opacity', '0');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.getByRole('button', { name: 'Back to top' }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
});

test('form sheets open on top of everything and fit the screen', async ({ page }) => {
  // On Safari a sheet used to open under the top bar and tabs, or below the
  // screen, because the page's fade-in held a transform. Each case opens a
  // sheet and checks its title, first field and Save button can be tapped.
  const cases: [string, string, string][] = [
    ['/earnings', 'Income', 'Income received'],
    ['/clients', 'Add lead', 'New lead'],
    ['/card', 'Record spending', 'Card spending'],
    ['/templates', 'Upwork proposal: bookkeeping or cleanup', 'Upwork proposal: bookkeeping or cleanup'],
  ];
  for (const [path, open, title] of cases) {
    await page.goto(`./#${path}`);
    await expect(page.locator('main h1').first()).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 400));
    await page.locator('main').getByText(open, { exact: true }).first().click();
    const dlg = page.getByRole('dialog');
    await expect(dlg.getByText(title, { exact: true }).first()).toBeVisible();
    // Measure once the opening slide has finished.
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
    const hits = await page.evaluate(() => {
      const d = document.querySelector('[role=dialog]')!;
      const panel = d.lastElementChild as HTMLElement;
      const r = panel.getBoundingClientRect();
      const on = (el: Element) => {
        const b = el.getBoundingClientRect();
        const top = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        return !!top && d.contains(top);
      };
      const heading = panel.firstElementChild!;
      const field = panel.querySelector('input, textarea, select');
      const buttons = [...panel.querySelectorAll('button')];
      const last = buttons[buttons.length - 1];
      return { inside: r.top >= -1 && r.bottom <= window.innerHeight + 1, heading: on(heading), field: field ? on(field) : true, last: on(last) };
    });
    expect(hits, path).toEqual({ inside: true, heading: true, field: true, last: true });
    await page.keyboard.press('Escape');
    await expect(dlg).toHaveCount(0);
  }
});

test('detail screens name themselves in the top bar', async ({ page }) => {
  const title = page.locator('header').first();
  await page.goto('./#/learn/foundations');
  await expect(title).toContainText('Outsourcing Fundamentals');
  await page.goto('./#/markets/us');
  await expect(title).toContainText('United States');
  await page.goto('./#/lab/lab-bankrec');
  await expect(title).toContainText('Bank reconciliation');
});
