# QuikStor Manager — Backlog

Deferred items, newest first. Move to "done" / delete as completed.

## Assets / branding
- [ ] **App launcher icon.** The home-screen icon (`app.json` → `expo.icon`) is still
  the Expo default placeholder. iOS launcher icons can't be transparent, so this
  needs a QuikStor square mark on a **solid background** (or a specified bg color).
  The in-app header already uses the brand mark (`assets/qs-logo-mark.png`).
- [ ] **Satoshi font.** Not yet available. App falls back to the system font
  (SF Pro / Roboto) per the handoff's RN fallback note. To enable: drop `.otf`
  files in `assets/fonts/`, register in `App.tsx` `useFonts`, set `FF.satoshi*`
  in `src/theme/typography.ts`.

## Functionality (later phases)
- [ ] Role-based UI gating (mask contact info for read-only, hide payment/gate for
  unpermitted roles) — needs a real role on the auth/user context.
- [ ] Pull-to-refresh on list screens — wire once screens read live data.
- [ ] Real QuikStor API integration (replaces `src/data/mockData.ts` + mocked auth).
