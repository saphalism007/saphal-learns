# Testing report

Version 1.4.0, 11 December 2026.

No testing was done on physical devices. Everything below ran on the development Mac. Device checks emulate screen size, pixel density and touch; they do not reproduce each device's own browser exactly.

## Automated checks

| Check | Command | Result |
| --- | --- | --- |
| TypeScript, strict | `npm run typecheck` | Pass, no errors |
| Unit tests | `npm test` | 23 of 23 pass |
| House style | `npm run check` | Pass |
| Internal links (lessons, tracks, templates, intelligence ids) | `npm run links` | Pass |
| Production build | `npm run build` | Pass |
| Browser tests (Playwright) | `npm run e2e` | 90 of 90 pass (details below) |
| Version tally | `npm run tally` | Matched (details below) |
| Live site check | `npm run e2e:live` | Pass in Chrome and WebKit (details below) |

Unit tests cover: day counting and the 7 stages; fitting the plan to the chosen time; follow-ups first; tasks ahead when time allows; routine keys (day, Sunday week, month); plan integrity; pricing floor and target; simulator; clients needed for a target; opportunity evaluator risk rule; job post analyzer on a risky and a good post; capacity; idea score; currency conversion; ledger totals; the USD 500 Dollar Card default; migration of old or partial data; two device merge (newest edit wins, deletions stick); all 10 practice datasets (deterministic, non empty); CSV quoting; HTML escaping and link safety; template token fill; built-in owner details (filled once, never overwriting typed values); calendar file (CRLF line ends, 75 byte line folding, escaped text, Kathmandu time zone, weekly and monthly routines starting on a matching day); Obsidian links (vault, folder, title and content survive encoding exactly).

## Browser tests (Playwright)

Eighteen tests run in five projects: WebKit (the engine inside Safari) at iPhone 18 Pro Max, iPad Pro 13 and MacBook Pro 14 sizes, and Google Chrome at Samsung Galaxy A54 and MacBook Pro 14 sizes. Each runs in a fresh, empty browser profile, so no real data is read or changed.

| Test | Result in all 5 projects |
| --- | --- |
| Opens straight in with no questions, details built in, a planned day ready | Pass |
| Every screen (58 routes) renders with no error and no sideways scrolling | Pass |
| A lead is saved and is still there after a reload | Pass |
| The job analyzer scores a post on the device | Pass |
| Saphal Mentor answers offline with no API key | Pass |
| Dark appearance is applied and remembered | Pass |

| Settings, About shows version and build code, Matched with the server | Pass |
| A newer build on the server installs at once, only once, and keeps a just saved lead | Pass |
| An update waits while you type, keeps the text, then installs when you stop | Pass |
| Setup screens (from Settings): date field inside its card, equal skill rows, every chosen service visible | Pass |
| Every screen (all pages, every track, a lesson from each track, every market, lab and journey) fits: nothing runs off the screen or out of its card | Pass |
| Back is in the top bar of every screen except Home | Pass |
| Back returns to the previous screen at the place you left it; a screen opened from a link goes up to its parent, never out of the app | Pass |
| Search bar: instant results, filter by kind, arrow keys and Enter, recent searches, Escape | Pass |
| Scroll bar: drag to the bottom, tap the track to jump, Top returns (30 of 30 repeated runs) | Pass |
| Form sheets open on top of the top bar and tabs, inside the screen, with title, first field and last button tappable | Pass |
| Detail screens (track, country, lab) name themselves in the top bar | Pass |

Result: 90 passed, 0 failed (5 live site checks skipped; they run with `npm run e2e:live`).

## Live site

`npm run e2e:live` opens https://saphalism007.github.io/saphal-learns/ in a fresh profile, checks version.json, opens Today, waits until every built file is stored, cuts the network, reloads, and opens Markets, Compliance, a practice lab, Pricing and Saphal Mentor while offline.

- Chrome at MacBook size: passed 4 runs in a row.
- WebKit at iPhone size: passed.

## The owner's iPhone

On 10 December 2026 the owner sent screenshots of the five setup screens on an iPhone (installed app, version 1.2.1 or earlier). They showed three problems, fixed in 1.2.2: the start date field ran past its card, skill rows wrapped unevenly, and two chosen services were hidden. The iOS Simulator could not be used to check the fix because full Xcode is not installed on this Mac, so the date field fix was checked in WebKit at iPhone size only and needs a look on the phone.

## Every screen at iPhone size (1.5.0)

On 11 December 2026 every screen was opened at iPhone 18 Pro Max size in WebKit, in light and dark, 116 screens each, plus 13 form sheets and the All sections menu, and each was screenshotted and looked at. An automated pass also checked every screen for: fields that would make Safari zoom (text under 16 points), touch areas under 32 points, text under 11.5 points, content cut off, content hidden under the bottom tabs, and console errors. After the 1.5.0 fixes it reports nothing except two lines inside folded sections (not covered in use). This was not a check on the physical phone: the iOS Simulator needs full Xcode, which is not installed.

## Upgrading an old copy on a phone

The owner's phone still showed the setup questions after 1.3.0 was live: Safari was running a copy stored by version 1.1.1 or earlier, which opens from its own store and never replaces itself. From 1.4.0 a new service worker takes over as soon as it has downloaded, and the old copy reloads into the new version.

Checked on this Mac with real old builds served like GitHub Pages (Chrome, service worker in control): a copy of 1.1.1 (b7e414e) and a copy of 1.2.2 (c59a14a), each showing the setup questions, were reopened after the server switched to the new build. Both ended on Home with no questions and the setup flag saved, and a further reopen went straight in. From 1.2.2 this took under a second; from 1.1.1 it took longer in the test, because that version first opens its stored page and only then sees the new worker.

## Version tally and automatic update on the live site

- Deploy of 1.2.0: git commit 744e342, built 1.2.0 (744e342), live 1.2.0 (744e342). Matched.
- Real update test: a copy of the live app (1.2.0) was left open in Chrome with a saved lead. 1.2.1 (2fc8a46) was then built, pushed and deployed. The open copy switched to 1.2.1 by itself 57 seconds after the wait began (that time includes building and publishing), reloaded exactly once, showed Matched, and the lead was still there.

## External links

`npm run links -- --external` requests every outside link (94). The automated pass flags sites that refuse scripts, so the flagged ones were then rechecked on 10 December 2026, first with a browser identity and then by opening each in the app's built-in browser.

- Working: every flagged Upwork, Fiverr, Udemy, Payhip, We Work Remotely, CPA Canada and LinkedIn page, and ican.org.np and mof.gov.np (their servers send an incomplete certificate chain, which browsers fill in).
- Broken, fixed: Upwork's trust and safety page returned 404. Replaced with Upwork's help articles on trust and safety and on recognising scams.
- Moved, updated: Upwork's hourly rates guide and Toptal's finance page now redirect to new addresses; the app links to the new ones.
- Not checked: ico.org.uk (2 links), Chartered Accountants ANZ, Etsy and Guru answer automated browsers with a bot check, which was not bypassed. Open these by hand when you next use them.
- The checker no longer reads a URL followed by an escaped line break as a link.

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
6. Found on the live site (1.0.0): screens not yet opened could fail offline. The service worker stored the full file list only after the page asked it to, so a quick visit could leave most screens uncached. Fix (1.0.2): the service worker now stores every built file while it installs, before it takes over, and cache lookups ignore the Vary header that GitHub Pages adds.
7. Calendar file (fixed in 1.1.1): semicolons in names were not escaped, long lines were not folded as the calendar standard requires, and weekly or monthly routines could start on a day their rule does not produce, which some calendars show as an extra event.
8. A dead link: Upwork retired its trust and safety page (404). Replaced in 1.1.1.

## Not tested

- Physical devices. WebKit in Playwright is close to Safari but is not Safari itself, and Chrome at phone size is not Chrome on a Samsung phone.
- Installing to the Home Screen or Dock.
- The optional Claude API answers (no API key was used).
- Obsidian links opening the Obsidian app. The link format is unit tested and the home note each link opens exists in all three vaults.
- Importing the calendar file into Apple Calendar and Google Calendar. The file itself is checked against the standard's structure rules by a unit test.
- Push notifications while the app is closed (not supported by design).
