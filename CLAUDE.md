# note-it (tdjr-info-service)

A personal, self-hosted Evernote replacement for one user. Rich-text notes; every device keeps a full offline copy and syncs through a small server.

## Rules

- Never commit or print the content of the Evernote exports. _Why: they're the user's private notes._
- Credentials: follow [deploy.md, Credentials](docs/deploy.md#credentials). Ask before any SSH to the droplet.
- Tests go in each package's `test/`, never in `src/` (red-first covers `src/**`). The desktop app isn't under red-first until it has a test harness (D-001).
- Don't add vitest or `@tdjr/core` to `apps/server/package.json`. _Why: npm 11 then drops rolldown's native bindings from the lockfile, which breaks Vite and Vitest._
- Every clickable control changes slightly on hover; informational text doesn't. Hints use the app's `Tooltip` component (500 ms delay, `align="end"` near the right edge), never native `title`. When you touch older UI that still uses `title`, say so.
- A synced device may only send records the server understands. Ship the server first. _Why: the vault needed server 0.2.0, and older servers stop that device's sync._
- nmi-notes is a separate project. Don't bring it into this one's design.
- In Windows PowerShell 5.1, use `npm.cmd`.

## Docs

- [Status](docs/STATUS.md), [decisions](docs/decisions.md), [testing](docs/testing.md), [deploy](docs/deploy.md).
- Areas: [design](docs/design.md), [sync](docs/sync.md), [passkeys](docs/passkeys.md), [vault](docs/vault.md), [tags](docs/tags.md), [mobile](docs/mobile.md). Rewrite the area doc in the same change as the code. Finished plans are in `docs/history/`.
