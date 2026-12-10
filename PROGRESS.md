# Saphal Learns: development status

Last updated 10 December 2026. Version 1.0.0 (not yet built or deployed).

## Done
- Project scaffold: Vite 7, React 19, TypeScript strict, Tailwind 3, lucide-react, minisearch.
- Branding: original logo (public/icon.svg), all PNG icons incl. Apple touch and Android maskable, manifest, splash.
- PWA: service worker (public/sw.js), update check pattern from Saphal PS5 (src/lib/update.ts).
- Data layer: IndexedDB store with localStorage fallback, record level merge for sync (src/lib/store.ts).
- Formatting (Asia/Kathmandu dates, USD and NPR lakh grouping), hash router, Markdown renderer.
- Content (src/content): 66 lessons in 15 tracks, 40 services, 9 markets with scoring, 15 niches,
  14 software programmes, 13 certifications, 50+ verified resource links, 75 glossary terms,
  10 objections, 10 interview scenarios, 25 templates, 20 SOPs, 13 contract documents,
  13 delivery stages, 14 income sources, 15 product lab steps, 365 day roadmap (7 stages,
  70 tasks, 9 routines), 10 journeys, 13 practice labs, business intelligence feed,
  content calendar, staff readiness, website guide.
- Metrics engine (src/lib/metrics.ts).

## Remaining (in order)
1. lib: planner (today tasks), calculators (pricing, simulator, evaluator, job post analyzer, capacity),
   recommendation engine, datasets (CSV generators for labs), search index, export, Obsidian links
   (vaults: Saphal CA Intelligence, Saphal Market Intelligence, Saphal Knowledge Universe; notes go to a
   "Saphal Learns" folder only), reminders, NRB FX fetch (https://www.nrb.org.np/api/forex/v1/rates, CORS open),
   optional Claude API.
2. UI: shell (sidebar, bottom tabs), main.tsx, App, and all views (Home, Today, Roadmap, Learn, Lesson,
   Find Work, Network, Clients CRM, Business tools, Earnings, Dollar Card, Resources, Mentor, Settings, Search).
3. scripts/check-style.mjs, scripts/deploy.mjs (gh-pages branch; keychain token lacks workflow scope),
   scripts/check-links.mjs, tests.
4. Build, test (Playwright device sizes), push to https://github.com/saphalism007/saphal-learns (empty, main),
   enable Pages from gh-pages, verify https://saphalism007.github.io/saphal-learns/.
5. README, install guide, maintenance docs, costs, limitations.

## Notes
- Owner name used: Saphal Maharjan (as in Saphal Hub and git config); editable in Settings.
- The Saphal PS5 project folder still has origin set to saphal-learns; its deploy script would push there.
