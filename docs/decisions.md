---
kind: log
---

# Decision log

This log is append-only. Never edit or remove an entry; supersede it with a new one instead.

Decisions made before 2026-12-12 are recorded in each area doc's "Decisions" section (design, sync, passkeys, vault, tags, mobile) and in [history/](history/).

## D-001 · 2026-12-12 · Adopt ai-rules tooling

`.ai-rules.json` sets up three things:

- **redfirst:** `apps/server/src/**` and `packages/*/src/**` need a failing test before code changes.
  - The tests moved out of `src/` into each package's `test/` folder, so the source globs can cover `src/**` whole. The test counts were the same before and after: core 28, enex 16 (plus 1 local-only, skipped), server 14.
  - The desktop app (`apps/desktop`, including `src-tauri`) isn't covered yet, because it has no test harness. The user chose to add it once one exists.
- **doccheck:** `docs/*.md`, the READMEs and CLAUDE.md are checked. Finished plans moved to `docs/history/`, out of scope.
- **pre-push:** runs four steps:
  1. CI's push check, the gitleaks scan of the full history;
  2. the Postgres container, started with `--wait` (a healthcheck was added) so the server's end-to-end test runs rather than skipping;
  3. `npm run typecheck`;
  4. `npm test`.

  Steps 3 and 4 are the release workflow's checks, run on every push so a release tag can't surprise.

The baseline was green before adoption: typecheck, all tests, and gitleaks over 83 commits with no leaks.
