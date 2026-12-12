---
status: current
covers: [apps/server/test/**, packages/core/test/**, packages/enex/test/**, apps/server/docker-compose.yml]
---

# Testing

- **Tests live in each package's `test/` folder, never in `src/`.** Red-first covers `src/**` (D-001). The tsconfig of each package includes `test`, so typecheck covers the tests too.
- **Commands:** `npm test` and `npm run typecheck`. Pre-push runs both after the gitleaks scan.
- **The server's end-to-end test needs Postgres on 5320.** `npm run db:up -w @tdjr/server` starts it and waits until it's healthy; pre-push does the same. Without a database the test skips itself and the run still passes, so check the server's count (14) if it matters.
- **Real-export check** (`packages/enex/test/real-exports.local.test.ts`, git-ignored, prints counts only). Run it from `packages/enex`: `ENEX_DIR=../../../evernoteExports2026.11.17 npx vitest run real-exports --disableConsoleIntercept`. Without the flag, the per-file counts don't print. Never commit or print the exports' content.
- **jsdom workaround:** jsdom 29 crashes on some mixes of `background` shorthand and longhand. The local test drops `background*` declarations only from styles jsdom can't parse. Browsers, and the app, parse them fine.
- **The release workflow runs Postgres 16 (as on the droplet); local compose runs 17.**
