# Saphal Learns: development status

Last updated 10 December 2026. Version 1.0.2, live at https://saphalism007.github.io/saphal-learns/

## State

All planned screens are built. See [docs/CHECKLIST.md](docs/CHECKLIST.md) for every requirement marked implemented, tested, partial or planned, and [docs/TESTING.md](docs/TESTING.md) for what was tested and how.

## Next, in order

1. Use the app daily for two weeks and note friction.
2. Confirm the items marked Verify in the Compliance centre with NRB, IRD and your bank.
3. Re-check external links every three months (`npm run links -- --external`).
4. Consider a custom domain once the firm website is ready.

## Notes for future work

- Owner name used: Saphal Maharjan (as in Saphal Hub and git config); editable in Settings.
- Storage keys must never change (see docs/MAINTENANCE.md).
- Deploys go to the gh-pages branch with `npm run deploy`; no GitHub Actions (token lacks workflow scope).
