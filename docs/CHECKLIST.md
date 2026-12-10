# Completion checklist

Status meanings:

- **Implemented and tested**: built, and covered by unit tests or browser tests (see [TESTING.md](TESTING.md)).
- **Implemented**: built and checked by hand in the browser, without an automated test.
- **Partial**: built with a stated limit.
- **Planned**: not built.

No item was tested on a physical device. Browser tests emulate each device's screen size in WebKit (Safari's engine) and Chromium.

## Foundation

| Requirement | Status |
| --- | --- |
| Separate repository, independent of Saphal Hub | Implemented |
| Original logo and icon set (app, Apple touch, Android maskable) | Implemented |
| Light and dark modes, following the device by default | Implemented and tested |
| House style: no em dashes, emoji or filler words; one icon set; no purple | Implemented and tested (`npm run check`) |
| Installable PWA with manifest | Implemented |
| Offline use, including screens not yet opened | Implemented and tested on the live site (Chrome and WebKit) |
| Version tally (app, server, git) and automatic updates with Update now | Implemented and tested on the live site |
| Layout for MacBook Pro, iPad Pro 13, iPhone 18 Pro Max, Samsung A54 | Implemented and tested at emulated sizes |
| Error boundary so one screen cannot blank the app | Implemented |

## Start and plan

| Requirement | Status |
| --- | --- |
| Opens straight in with your details built in, no questions; welcome setup available from Settings | Implemented and tested |
| What should I do today? with time selection, task detail, snooze, done and undo | Implemented and tested |
| Adaptive 365 day programme in 7 stages, missed tasks roll forward, tasks ahead when time allows | Implemented and tested |
| Routines (daily, weekly from Sunday, monthly) | Implemented and tested |
| First client journeys | Implemented |
| Daily, weekly, monthly and quarterly reviews | Implemented |
| Recommendations engine (follow-ups, invoices, behind plan, backups, renewals) | Implemented |

## Learn

| Requirement | Status |
| --- | --- |
| Academy: 78 lessons in 15 tracks with quizzes, checklists, notes, Nepali summaries, print | Implemented |
| Marketplace academies (Upwork, Fiverr, LinkedIn, others) | Implemented |
| Flashcards with spaced repetition, glossary, notebook, bookmarks | Implemented |
| Practice lab with 13 exercises and generated fictional datasets | Implemented and tested |
| Software academy and certification planner | Implemented |
| Business English and interview practice | Implemented |

## Connect and win clients

| Requirement | Status |
| --- | --- |
| Marketplace search links, opportunity tracker | Implemented |
| Job post analyzer | Implemented and tested |
| Opportunity evaluator | Implemented and tested |
| Relationships, firm outreach research and scoring, LinkedIn builder with 30 and 90 day plans, content calendar | Implemented |
| CRM: 13 stages, drag and drop, search, sort, filter, duplicate detection, CSV import and export, activity, analytics | Implemented and tested (save and reload) |
| Proposal builder with Word and PDF export, linked to a lead | Implemented |
| Templates filled from your profile, objection library, portfolio and case studies | Implemented and tested (token fill) |
| No automatic sending, posting or proposal submission | Implemented (by design: copy and send yourself) |

## Business and scale

| Requirement | Status |
| --- | --- |
| Strategy, services catalogue, market explorer, niche selector | Implemented |
| Compliance centre (NRB, income tax, VAT, ICAN ethics) with verification status | Implemented |
| SOPs, contracts, delivery checklists, capacity planner, staff training | Implemented and tested (capacity) |
| Website planner, idea evaluator, active and passive income, digital product lab | Implemented and tested (idea score) |
| Business intelligence with sources and dates | Partial: a reviewed snapshot; no automatic news feed |

## Earn

| Requirement | Status |
| --- | --- |
| Earnings ledger with gross, platform fees, bank charges, net, operating profit | Implemented and tested |
| Multi currency with NPR and other rates | Implemented and tested |
| Invoices with part payments, withholding and bank charges | Implemented |
| USD 500 Dollar Card budget with default split and renewals | Implemented and tested |
| Pricing calculator, revenue simulator, recurring revenue | Implemented and tested |
| Milestones | Implemented |

## Help, data and integrations

| Requirement | Status |
| --- | --- |
| Saphal Mentor without paid AI | Implemented and tested |
| Optional Claude answers with your own key, default model Claude Opus 5.5 | Implemented; not tested against the live API (no key used) |
| Global search with filters and recent searches | Implemented |
| Search bar in the top bar of every screen: instant results, filters by kind, keyboard, highlights | Implemented and tested |
| Back button on every screen, returning to where you were; parent screen when opened from a link | Implemented and tested |
| Scroll bar on every screen: drag, tap to jump, section label while dragging, progress line, back to top | Implemented and tested |
| Every screen fits phones, iPad and Mac: automated check of every screen at five sizes | Implemented and tested |
| Resource library with costs and relevance | Implemented |
| Settings: profile, Asia/Kathmandu time, USD and NPR, NRB rate fetch | Implemented |
| Backup and restore (JSON), merge sync, CSV and Excel export, erase with backup | Implemented and tested (merge) |
| Calendar reminders (.ics) and in-app notification | Partial: no reminders while the app is closed (see LIMITATIONS.md) |
| Obsidian: notes into a Saphal Learns folder in each of the 3 vaults | Implemented; home note created in each vault |
| Saphal Hub link, no shared data | Implemented |
| Safe rendering of typed text and AI replies | Implemented and tested |

## Delivery

| Requirement | Status |
| --- | --- |
| Unit tests (Vitest) | Implemented: 23 tests |
| Browser tests at device sizes (Playwright, WebKit and Chrome) | Implemented and tested: 45 of 45 pass |
| Deployed to GitHub Pages (gh-pages branch) | Implemented and tested: live at https://saphalism007.github.io/saphal-learns/ |
| README, install guide, maintenance, costs, limitations, testing report, this checklist | Implemented |
| Real device testing | Planned: to be done by the owner on each device |
