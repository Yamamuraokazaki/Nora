# Suicide Hotline // いのちの電話

Standalone, mobile-first fictional interactive story, separate from Interlude. The hotline contact opens a story conversation with Nora Bennett; it is not a real hotline or medical service. No login, paid dependency, or server-side conversation storage. The portraits are direct crops of the two user-supplied references.

## Run and deploy
Static files live in `site/`. Existing Cloudflare Worker name and route are unchanged; Cloudflare Git integration should deploy `main` automatically when connected. For an authenticated manual deploy use `npx wrangler deploy`. The optional GitHub Actions workflow deploys only if the Cloudflare credentials are already configured.
Run `node tests/story.test.cjs && node tests/app.test.cjs` for dependency-free tests. Optional mobile browser integration test: `node tests/mobile.test.cjs` with Playwright and an installed Chromium binary.

## AI and notifications
The app uses the existing OpenRouter free-model router and a user-supplied key saved locally on the device. The key can be forgotten in Settings and is not part of exported story data. Local browser storage is not a secure vault; use a private device. No provider key is embedded, and messages are sent to that provider when generating replies. Real model availability and rate limits depend on the provider. Check-ins use actual generation and are eligible at four-hour intervals during daytime, after the personal contact has been exchanged. Browser notifications show the sender only, with permission. Closed-app push and scheduled server-side generation are not configured. iPhone notifications require compatible installed Home Screen web app support. No fake check-ins are generated.

## Persistence
Existing `nora.chat.v1` data stays untouched. A new `nora.story.v2` store retains the old history as a readable archive, imports previous exports without replacing current history, and saves the new hotline and personal chats separately. Private character memory, readable journal, and milestones are separate. The new story starts with strangers; the old conversation is not injected as fabricated shared history. Data is browser-origin local, not cloud-synced; export backups to guard against website storage deletion. No destructive reset control. The wallpaper photo is preserved when compatible.

## Character and narrative
The detailed canonical character bible is in `site/story.js`. The model is given channel, actual local time, recent conversation, established facts, journal, milestones and open story threads. The personal contact unlocks only on a fictional offer after the support relationship concludes and mutual comfort develops; distress blocks progression. This remains fiction and should not be mistaken for actual professional support. No forced trajectory or scripted tragedy.
