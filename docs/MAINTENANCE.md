# Maintenance

## Making a change

1. Edit the code or content in `src/`.
2. Run `npm run dev` and check the change.
3. Run `npm run check`, `npm test` and `npm run build`.
4. Raise the version in `package.json` (for example 1.0.0 to 1.0.1).
5. Commit and push to `main`.
6. Run `npm run deploy`. It refuses uncommitted or unpushed work, builds from the pushed commit, publishes, and waits until the live site reports the same version and build code, then prints the tally.

Open copies of the app find the new build within about a minute (at once when you switch back to them), save their data and switch over. They wait while you are typing or have a sheet open. Settings, About shows the version and build code of the app and of the server side by side; `npm run tally` shows the same from this Mac. Updating never touches stored data.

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

Undo the bad commit with a new commit, raise the version, push and deploy. Open copies then update to the rolled back build like any other release.

```bash
git revert <commit>
```

```bash
npm version patch --no-git-tag-version && git commit -am "Roll back <commit>" && git push && npm run deploy
```
