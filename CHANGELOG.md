# Changelog

## 1.5.0 (11 December 2026)

Every screen (116, light and dark) and every form sheet checked at iPhone 18 Pro Max size in WebKit, the engine inside Safari. Fixes:

- Fixed: on iPhone, form sheets (Income, Expense, Invoice, Card spending, Add lead, templates, services, software and others) opened under the top bar and bottom tabs, or below the screen where they could not be seen. Sheets now always open on top and fit the screen.
- The top bar names the screen you are on: the track, the lesson's track, the country, the lab, the journey or the lead, instead of just Learn, Business or Home.
- Dropdowns look the same as the other fields on every device, with a border, full height and a chevron, instead of Safari's small borderless control.
- Small links and buttons (tick circles, Steps, chips, filter pills, score buttons) are easier to tap on phones: each has a touch area of at least 44 by 44 points. In the content calendar the whole row ticks a post.
- Country pages list the ten scores one per row on phones, so labels no longer wrap onto three lines.
- Earnings and Home charts show month names (Jan, Feb) instead of cut off dates.
- Settings tabs wrap onto a second row instead of hiding Obsidian and the tabs after it off the side.
- Text under 12 points raised to 12 (stage days, attractiveness, support role).
- Proposal templates no longer repeat "Chartered Accountant" in the first line.
- Business toolkit no longer says 40 services; the catalogue has 41.
- Removed a console error ("ResizeObserver loop") that appeared on 21 screens.

## 1.4.0 (11 December 2026)

- Back button in the top bar of every screen (except Home), on every device. It returns to the screen you came from, at the place you left it. A screen opened from a link goes up to its parent and never out of the app. Alt and the left arrow also go back.
- Search bar in the top bar of every screen: results appear as you type, across lessons, templates, services, markets, resources and your own leads, contacts and opportunities, with matches highlighted, filters by kind, arrow keys and Enter, recent searches, and a link to all results. Cmd K, Ctrl K or the slash key jump to it. On phones the search row slides away while you scroll down and returns when you scroll up.
- Scroll bar on every screen: drag the handle to move through a long screen, or tap the track to jump; while dragging, a label shows the section you are in. A thin progress line under the top bar and a back to top button. Lists and tables that scroll inside a screen keep a thin visible bar.
- Fixed: long button labels (such as Resume on the Academy screen) ran off the side of the phone screen. Buttons now wrap or shorten with an ellipsis, and tile titles wrap. A new check opens every screen at five device sizes and fails if anything runs off the screen or out of its card.
- Fixed: a phone holding a copy of version 1.1.1 or earlier kept showing the setup questions, because that copy never replaced itself. The new version now takes over as soon as it has downloaded, and setup is saved as done so no copy asks again.

## 1.3.0 (10 December 2026)

- No setup questions: the app opens straight to Home on every device, with your details, time, skills and targets built in. The welcome setup now appears only when you choose Run the welcome setup again in Settings, Profile.
- The "Finish setting up your profile" recommendation is removed.

## 1.2.2 (10 December 2026)

Fixes from the owner's iPhone screenshots of the setup screens:

- Services: all 41 are listed, grouped, and the ones that are support work for a licensed professional are marked "support role". Two default services (Financial statement preparation, Audit documentation support) were chosen but hidden, so they could not be seen or removed; 17 others were never shown.
- Skills: every row has the label above and five equal buttons on phones, instead of some rows wrapping and some not.
- Start date: the date field no longer runs past the card in iOS Safari.

## 1.2.1 (10 December 2026)

- The version badge stays on one line.
- First release delivered by the new automatic update, tested on the live site with a copy of the app left open.

## 1.2.0 (10 December 2026)

- Version tally: the app shows its version and build code (the git commit) at the foot of the sidebar, in the More sheet and in Settings, About, beside the version on the server, with Matched or Not matched.
- Updates install themselves: the app checks every minute while open, on return and on reconnect, saves your data, and switches to the new build at once. It waits while you are typing or have a sheet open. Update now is always available in Settings, About.
- The service worker loads the newest page first when online, so opening the app never shows an old build.
- Deploys publish only a pushed commit and wait until the live site reports that version and build. `npm run tally` compares package.json, git, GitHub and the live site.

## 1.1.1 (10 December 2026)

- Calendar file: semicolons escaped, long lines folded to the standard's 75 byte limit, and weekly and monthly routines start on a day that matches their repeat rule.
- Links: Upwork's retired trust and safety page replaced with its current help articles; moved Upwork and Toptal pages updated.
- Tests for the calendar file and Obsidian links (22 unit tests).

## 1.1.0 (10 December 2026)

- Your professional details are now built into the app (src/content/owner.ts): name, title, firm, qualifications, city, experience, staff, email, website, LinkedIn, phone, languages and a short professional summary, taken from your entries, casaphalmaharjan.com.np and Saphal Hub's firm settings.
- New profile fields: phone or WhatsApp, languages, professional summary. Templates can use {{phone}}, {{languages}} and {{summary}}; proposals gain an About me section and a phone line.
- Existing installs: empty profile fields are filled once from the built-in details. Anything you typed is kept.

## 1.0.2 (10 December 2026)

- Offline: the service worker now stores every screen while it installs, so the app works offline right after the first visit. Found by the live site test.
- Cache lookups ignore the Vary header GitHub Pages sends.
- Added the live site check (`npm run e2e:live`).

## 1.0.1 (10 December 2026)

- First attempt at the offline cache matching fix.

## 1.0.0 (10 December 2026)

First release.

- Start: home dashboard, What should I do today? with time selection and full task detail, adaptive 365 day programme in 7 stages, 10 first client journeys, daily, weekly, monthly and quarterly reviews.
- Learn: 78 lessons in 15 tracks with quizzes, checklists, notes, bookmarks and Nepali summaries; flashcards with spaced repetition; glossary; notebook; 13 practice labs with generated fictional datasets; software academy; certification planner.
- Connect: marketplace search and academies, opportunity tracker, job post analyzer, opportunity evaluator, relationships, foreign firm outreach centre, LinkedIn builder, content calendar.
- Clients: 13 stage pipeline with drag and drop, filters, sorting, duplicate detection, CSV import and export, activity log, follow-ups and analytics.
- Business: strategy, service catalogue, market explorer, niche selector, proposal builder with Word and PDF export, templates, portfolio, objections, interview practice, compliance centre, SOPs, contracts, delivery, capacity, staff training, website planner, idea evaluator, income sources, digital product lab, business intelligence.
- Earn: earnings ledger, invoices, Dollar Card budget, pricing calculator, revenue simulator, recurring revenue.
- Help: Saphal Mentor (offline rules, optional Claude answers with your own key), global search, resource library.
- Platform: installable PWA, offline after first visit, update check, light and dark themes, IndexedDB storage, JSON backup and merge, CSV and Excel export, calendar reminders, NRB exchange rate, Obsidian notes.
