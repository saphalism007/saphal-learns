# Saphal Learns

**Learn. Connect. Earn. Scale.** Your journey to global professional success.

Saphal Learns is the international practice development system for Saphal & Associates, Chartered Accountants, Kathmandu. It is a private, installable web app (a PWA) that helps a Nepal based CA win foreign accounting and outsourcing clients, build recurring USD revenue, and scale the firm with trained staff.

Live app: https://saphalism007.github.io/saphal-learns/

It is independent of Saphal Hub: separate code, separate storage, separate deployment. It links to Saphal Hub but never reads or writes Hub data.

## What it does

| Pillar | Screens |
| --- | --- |
| Start | Home dashboard, What should I do today? (fits tasks to the time you have), 365 day programme in 7 stages, first client journeys, daily to quarterly reviews |
| Learn | Academy (78 lessons in 15 tracks, with quizzes, checklists, notes and Nepali summaries), flashcards with spaced repetition, glossary, notebook, practice lab (13 exercises on generated fictional data), software academy, certifications planner |
| Connect | Marketplace search and academies, opportunity tracker, job post analyzer, opportunity evaluator, relationships, foreign firm outreach centre, LinkedIn builder, content calendar |
| Clients | 13 stage pipeline with drag and drop, search, filters, sorting, duplicate detection, CSV import and export, activity log, follow-ups, acquisition analytics |
| Business | Strategy, 41 service catalogue, global market explorer (9 markets, adjustable weights), niche selector, proposal builder (Word and PDF), 25 templates, portfolio and case studies, objection library, interview practice, compliance centre, SOPs, contracts, delivery checklists, capacity planner, staff training, website planner, idea evaluator, active and passive income, digital product lab, business intelligence |
| Earn | Earnings ledger (gross, platform fees, bank charges, net), invoices, USD 500 Dollar Card budget, pricing calculator, revenue simulator, recurring revenue |
| Help | Saphal Mentor (works offline; optional AI with your own key), global search (Cmd K or Ctrl K), resource library (54 checked sources), settings, backup and sync |

## Where your data lives

This is the most important section. GitHub hosts the **code** only. It never receives your data.

| What | Where it is stored | Who can see it |
| --- | --- | --- |
| Everything you enter: profile, leads, contacts, income, invoices, notes, progress | In the browser on each device (IndexedDB, with localStorage as a fallback) | Only you, on that device |
| Backups | JSON or Excel files you download and keep (for example in iCloud Drive) | Whoever can open the file |
| Obsidian notes | Created by the Obsidian app in your vault, in a `Saphal Learns` folder, only when you press Send to Obsidian | Your vault, synced by iCloud |
| AI questions (optional, off by default) | Sent to Anthropic with a short summary of your profile and progress. No client names or contact details | Anthropic, under its API terms |
| Exchange rate (optional) | Fetched from the Nepal Rastra Bank public API when you press the button | Public data |
| App code and lesson content | GitHub repository `saphalism007/saphal-learns`, served by GitHub Pages | Public |

There is no server, no account and no analytics. The repository contains only fictional demonstration data.

The optional Anthropic API key is stored in the browser on your device only. It is never in the code or the repository. Remove it in Settings at any time.

## Run it locally

Needs Node 22 or later.

```bash
npm install
```

```bash
npm run dev
```

Opens on http://localhost:5174. Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Typecheck and build to `dist/` |
| `npm test` | Unit tests (Vitest) |
| `npm run check` | House style gate: no em dashes, emoji or filler words, one icon set, no purple |
| `npm run links` | Internal link check (`-- --external` also requests every outside link) |
| `npm run e2e` | Browser tests in WebKit and Google Chrome at phone, tablet and laptop sizes |
| `npm run e2e:live` | Checks the deployed site, including offline use |
| `npm run tally` | Compares package.json, the git commit, GitHub main and the live site |
| `npm run deploy` | Style check, tests, build, then publish to the `gh-pages` branch |

## Documentation

- [Install on each device](docs/INSTALL.md)
- [Maintenance and updates](docs/MAINTENANCE.md)
- [Operating costs](docs/COSTS.md)
- [Known limitations](docs/LIMITATIONS.md)
- [Testing report](docs/TESTING.md)
- [Completion checklist](docs/CHECKLIST.md)
- [Changelog](CHANGELOG.md)

## Honesty rules built into the app

The app never invents clients, income, job posts, reviews, testimonials or qualifications. Rates and market data are labelled as estimates. Regulatory points carry a verification status and date, and say where to confirm them. Templates leave [brackets] for you to fill with true, specific details. Nothing is sent, posted or submitted for you: you copy, review and send everything yourself.

## Licence

Private project of Saphal & Associates. All rights reserved.
