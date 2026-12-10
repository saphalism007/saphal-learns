# Testing report

Version 1.0.0, 10 December 2026.

No testing was done on physical devices. Everything below ran on the development Mac. Device checks emulate screen size, pixel density and touch; they do not reproduce each device's own browser exactly.

## Automated checks

| Check | Command | Result |
| --- | --- | --- |
| TypeScript, strict | `npm run typecheck` | Pass, no errors |
| Unit tests | `npm test` | 19 of 19 pass |
| House style | `npm run check` | Pass |
| Internal links (lessons, tracks, templates, intelligence ids) | `npm run links` | Pass |
| Production build | `npm run build` | Pass |
| Browser tests (Playwright) | `npm run e2e` | Results below |

Unit tests cover: day counting and the 7 stages; fitting the plan to the chosen time; follow-ups first; tasks ahead when time allows; routine keys (day, Sunday week, month); plan integrity; pricing floor and target; simulator; clients needed for a target; opportunity evaluator risk rule; job post analyzer on a risky and a good post; capacity; idea score; currency conversion; ledger totals; the USD 500 Dollar Card default; migration of old or partial data; two device merge (newest edit wins, deletions stick); all 10 practice datasets (deterministic, non empty); CSV quoting; HTML escaping and link safety; template token fill.

## External links

`npm run links -- --external` requested 92 outside links. 66 answered normally. 26 need a look by hand:

- 22 returned 403 or 429 from Upwork, Fiverr, LinkedIn, Toptal, Guru, Etsy, Udemy, Payhip, We Work Remotely, ICO, CPA Canada and CA ANZ. These sites block automated requests; the pages open normally in a browser.
- 2 Nepal government sites (ican.org.np, mof.gov.np) failed certificate checks in Node because their servers send an incomplete certificate chain. Browsers fill the gap and open them.
- 2 were not real links (an input placeholder and a URL inside a sentence).

## Browser checks by hand (in-app Chromium browser)

| Size | Device it stands for | Result |
| --- | --- | --- |
| 440 x 956 | iPhone 18 Pro Max | All screens render; bottom tabs and sheets work |
| 412 x 915 | Samsung Galaxy A54 | 59 screens, no sideways scrolling |
| 375 x 812 | Small phone | 52 screens, no sideways scrolling |
| 1032 x 1376 | iPad Pro 13 | Sidebar layout, charts and ledger correct |
| 1512 x 945 | MacBook Pro 14 | Light and dark themes correct |

Flows exercised: welcome setup skip; Today plan at each time option; job analyzer (good post scored 84, Apply); Saphal Mentor offline answer with related links; adding an income entry and seeing totals, milestone and ledger update; deleting it again.

## Bugs found and fixed during testing

1. Compliance centre crashed with an endless render loop. Cause: a store selector returned a new empty list on every read. Fix: the store hook now returns the previous list when its items are unchanged, which protects every screen from this class of bug.
2. Saphal Mentor crashed when leaving the screen. Cause: in current browsers `scrollIntoView` returns a promise, and the effect returned it. Fix: effects no longer return values.
3. One crashing screen blanked the whole app. Fix: each screen now has an error boundary with Try again and Home, and the message says stored data is safe.
4. Screens not opened before were unavailable offline. Fix: the build lists every file, and the app asks the service worker to cache them all after the first visit.
5. The Markdown renderer allowed any link scheme in typed text. Fix: only http, https, mailto and in-app links are allowed, and quotes are escaped.

## Not tested

- Physical devices.
- The optional Claude API answers (no API key was used).
- Obsidian links opening the Obsidian app (they need a click on a device with Obsidian).
- Calendar file import into Apple Calendar and Google Calendar.
- Push notifications while the app is closed (not supported by design).
