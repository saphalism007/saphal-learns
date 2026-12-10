# Maintenance

## Making a change

1. Edit the code or content in `src/`.
2. Run `npm run dev` and check the change.
3. Run `npm run check`, `npm test` and `npm run build`.
4. Raise the version in `package.json` (for example 1.0.0 to 1.0.1).
5. Commit and push to `main`.
6. Run `npm run deploy`.

Installed copies see the new version the next time they open (or within 30 minutes if left open) and show an Update now bar. Updating never touches stored data.

## Where things are

| Folder | Contents |
| --- | --- |
| `src/content/` | Lessons, services, markets, templates, resources, roadmap, SOPs and every other piece of written content |
| `src/lib/` | Logic: storage and sync (`store.ts`), today planner, calculators, metrics, search, exports, Obsidian, reminders, exchange rate, optional AI |
| `src/views/` | Screens |
| `src/ui/kit.tsx` | Shared components |
| `public/` | Icons, manifest, service worker |
| `scripts/` | Style gate, link check, deploy, icon generator |
| `tests/` | Unit tests; `e2e/` holds browser tests |

## Content that dates

Review these every three months, and whenever a rule changes:

- `src/content/owner.ts`: your built-in professional details (name, firm, contact, summary). Public details only; this repository is public. Changes reach new devices and empty fields; what you typed in Settings always wins.
- `src/content/extras.ts`: business intelligence items and their verified date.
- Compliance centre (`src/views/Business.tsx`): NRB card limits, income tax and VAT notes.
- `src/content/resources.ts`: links and costs. Run `npm run links -- --external` to find dead links. A 403 or 429 usually means the site blocks automated checks; open those by hand.
- Marketplace fees in lessons and `src/content/services.ts` rate notes.

Change the verified date wherever you confirm a fact again.

## Storage rules for future changes

- The storage keys (`saphal-learns` IndexedDB database, `state.v1` key, `saphal-learns.state.v1` and `saphal-learns.theme` in localStorage) must never change. Changing them would hide existing data.
- New fields go into `defaultState()` and are filled in by `migrate()`, so older data keeps loading.
- Never remove a field without a migration step.

## Deployment

`npm run deploy` publishes `dist/` to the `gh-pages` branch through a temporary git worktree. GitHub Pages serves that branch. A GitHub Actions workflow is not used because the git token on this Mac does not have the `workflow` scope.

## Rolling back

Check out the previous release commit, build and deploy:

```bash
git checkout <commit> -- .
```

```bash
npm run build && node scripts/deploy.mjs
```

Then return to `main` with `git checkout main -- .` once the fix is made.
