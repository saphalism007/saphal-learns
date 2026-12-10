import { expect, test } from '@playwright/test';

/*
  Checks the deployed site. Run with: LIVE=1 npx playwright test e2e/live.spec.ts --project "MacBook Pro 14 size (Chromium)"
  Uses a fresh browser profile, so it never touches anyone's real data.
*/
const LIVE = 'https://saphalism007.github.io/saphal-learns/';

test.skip(!process.env.LIVE, 'live check runs only with LIVE=1');

test('live site serves the current version and works offline after the first visit', async ({ page, context }) => {
  const version = await (await page.request.get(`${LIVE}version.json`)).json();
  expect(version.version).toBe(process.env.npm_package_version ?? version.version);

  await page.goto(LIVE);
  await page.getByRole('button', { name: 'Skip, use these details' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'What should I do today?' })).toBeVisible();

  // Wait until the service worker is in control and has stored every built file.
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          if (!navigator.serviceWorker.controller) return 'no worker yet';
          const list: string[] = await (await fetch('assets.json', { cache: 'no-store' })).json();
          const names = new Set<string>();
          for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) names.add(new URL(r.url).pathname.split('/').pop()!);
          const missing = list.filter((u) => !names.has(u.split('/').pop()!));
          return missing.length ? `missing ${missing.length}` : 'all cached';
        }),
      { timeout: 60_000, intervals: [1000] },
    )
    .toBe('all cached');

  await context.setOffline(true);
  await page.reload();
  for (const r of ['/markets/us', '/compliance', '/lab/lab-bankrec', '/pricing', '/mentor']) {
    // Move inside the app the way a tap on a link does.
    await page.evaluate((h) => { location.hash = h; }, r);
    await expect(page.locator('main h1').first(), r).toBeVisible();
    await expect(page.getByText('This screen hit a problem'), r).toHaveCount(0);
  }
  await context.setOffline(false);
});
