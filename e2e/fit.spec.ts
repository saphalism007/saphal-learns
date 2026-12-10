import { expect, test } from '@playwright/test';
import { PAGES } from '../src/lib/nav';
import { LESSONS } from '../src/content/lessons';
import { TRACKS } from '../src/content/tracks';
import { MARKETS } from '../src/content/markets';
import { LABS, JOURNEYS } from '../src/content/extras';

/*
  Every screen, at every device size: nothing may run off the side of the
  screen or out of its card. Long lessons are sampled from every track.
*/
const ROUTES = [
  ...PAGES.map((p) => p.path),
  '/work/search', '/work/opportunities', '/work/analyzer', '/work/evaluator', '/earnings/invoices', '/welcome',
  ...TRACKS.map((t) => `/learn/${t.id}`),
  ...TRACKS.map((t) => LESSONS.find((l) => l.track === t.id)).filter(Boolean).map((l) => `/lesson/${l!.id}`),
  ...MARKETS.map((m) => `/markets/${m.id}`),
  ...LABS.map((l) => `/lab/${l.id}`),
  ...JOURNEYS.map((j) => `/journeys/${j.id}`),
];

test('every screen fits: nothing runs off the screen or out of its card', async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto('./#/');
  // A lesson in progress makes the Resume button appear on the Academy
  // screen; the longest title is the hardest case.
  const longest = [...LESSONS].sort((a, b) => b.title.length - a.title.length)[0];
  await page.evaluate((h) => (window.location.hash = h), `/lesson/${longest.id}`);
  await expect(page.locator('main h1')).toHaveText(longest.title);
  await page.evaluate(() => (window.location.hash = '/learn'));
  await expect(page.getByRole('link', { name: /^Resume:/ })).toBeVisible();
  const problems: string[] = [];
  for (const r of [...new Set(ROUTES)]) {
    await page.evaluate((h) => (window.location.hash = h), r);
    await page.waitForFunction(() => !document.querySelector('[aria-busy="true"]') && document.querySelector('main h1, h1'), null, { timeout: 10_000 });
    await page.waitForTimeout(80);
    const found = await page.evaluate(() => {
      const W = document.documentElement.clientWidth;
      const out: string[] = [];
      const clippedBy = (el: Element) => {
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          const o = getComputedStyle(p).overflowX;
          if (o !== 'visible') return p;
        }
        return null;
      };
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) continue;
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed' || cs.visibility === 'hidden') continue;
        const name = `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 50)}"`;
        const clip = clippedBy(el);
        if (!clip && (r.right > W + 1 || r.left < -1)) out.push(`off screen by ${Math.round(Math.max(r.right - W, -r.left))}px: ${name}`);
        const card = el.parentElement?.closest('.card');
        if (card && (!clip || card.contains(clip))) {
          const c = card.getBoundingClientRect();
          if (!clip && (r.right > c.right + 1 || r.left < c.left - 1)) out.push(`out of its card by ${Math.round(Math.max(r.right - c.right, c.left - r.left))}px: ${name}`);
        }
      }
      if (document.documentElement.scrollWidth > W + 1) out.push(`page scrolls sideways by ${document.documentElement.scrollWidth - W}px`);
      return [...new Set(out)].slice(0, 4);
    });
    for (const f of found) problems.push(`${r}: ${f}`);
  }
  expect(problems, problems.join('\n')).toEqual([]);
});
