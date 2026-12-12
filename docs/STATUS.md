# Status

Rewritten each session. Keep it short. The full log of work to 2026-11-22 is in [history/status-2026-11-22.md](history/status-2026-11-22.md); decisions are in [decisions.md](decisions.md) and in each area doc.

- **Where we are:** paused since 2026-11-22 while the user uses the desktop and Android tablet day to day. On resuming, start with whatever that use turned up, then the iPhone app.
- **Live:** the sync server at https://notes.tillmanjr.com runs 0.2.0 or later (vault sync between desktop and tablet confirmed on 2026-11-22). `explorations.tillmanjr.com` is served from the same droplet (since 2026-12-10; content lives in the separate `tillmanjr/explorations` repo). Runbook: [deploy.md](deploy.md).
- **Open branches:** `feature/about` and `feature/installer` (local, unmerged). The other local branches are merged.
- **Next candidates:**
  - **iPhone app:** feature for feature with Android, as far as Apple's guidelines allow. Code and the iOS project live on this PC, with the Mac Mini as an SSH build machine. Needs the Apple Developer account renewed (the user is checking).
  - **Tablet checks still to do:** attachments, Share to Notes, and signing in again after a relaunch.
  - **Vault:** the auto-lock timer and the Change passphrase dialog haven't been clicked through yet.
- **Open threads:**
  - Whether to widen near-black to the grays `#424242`/`#444444` (10 runs). The user hasn't decided.
  - One "Recipes - Food" note has light VS Code-style text on no background, which is hard to read in light mode. Fix it by hand, or add a light-text rule.
- **Known gaps:**
  - opening or previewing non-image attachments;
  - downloading remote web-clip images (21 in the exports);
  - dragging tags and notes;
  - saved searches;
  - note history;
  - breadcrumbs (shape not decided).
- **Follow-ups:**
  - Dependabot #1 (glib) is a Linux-only Tauri dependency; the recommendation is to dismiss it as not used.
  - `libsqlite3-sys` (bundled SQLite CVE) waits on Tauri's SQL plugin moving to sqlx 0.9.
- **Known debt:** red-first doesn't cover the desktop app (`apps/desktop`) until it has a test harness (D-001).
