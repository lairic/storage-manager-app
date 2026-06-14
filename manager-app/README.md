# QuikStor Manager — React Native App

Mobile-first operational app for self-storage facility managers, built from the
Claude Design handoff (`../DESIGN_HANDOFF.md` and `../initial handoff.zip`).

**Stack:** Expo SDK 56 · React Native 0.85 · React 19 · TypeScript · React Navigation 7 · react-native-svg

## Running

```bash
cd manager-app
npm install          # if not already installed
npx expo start       # then press i (iOS), a (Android), or scan the QR with Expo Go
```

Type-check: `npx tsc --noEmit`

### Logging in (testing)

By default the app runs in **dev-auth mode** (no backend configured): enter **any**
non-empty email + password on the Login screen and you're in, running on the bundled
mock data. The session persists, so it auto-logs-in on relaunch (Sign Out from the More
tab to reset).

To point at a live backend instead, set `EXPO_PUBLIC_API_URL` (e.g. in `manager-app/.env`)
to the Next.js app URL — dev mode turns off and Login calls `POST /api/mobile/login`.
See `INTEGRATION_PLAN.md` for the full integration scope and the backend contract.

## What's implemented — Phase 1 complete (all 13 V1 screens)

| Area | Status |
|------|--------|
| Design tokens (colors, typography, status map, shadows) | ✅ `src/theme/` |
| Shared components (Icon, StatusBadge, MetricCard, Card, AppHeader, AlertBanner, ProgressBar, QBtn, ModalSheet, SectionLabel, Divider, RowItem, Toggle) | ✅ `src/components/` |
| Navigation (5-tab bottom bar + native stack, detail screens cover the tab bar) | ✅ `src/navigation/` |
| Data layer (React Query hooks, dev-mock ↔ live BFF switch) | ✅ `src/data/source.ts`, `src/data/hooks.ts` |
| Auth (secure-store session, auto-login, dev/live modes) | ✅ `src/auth/`, `src/api/client.ts`, `src/config.ts` |
| Screen 01 — Login | ✅ `LoginScreen.tsx` |
| Screen 02 — Today Dashboard | ✅ `DashboardScreen.tsx` |
| Screen 03 — Facility Switcher (bottom sheet) | ✅ `FacilitySwitcher.tsx` |
| Screen 04 — Tenant Search | ✅ `TenantSearchScreen.tsx` |
| Screen 05 — Tenant Detail | ✅ `TenantDetailScreen.tsx` |
| Screen 06 — Leads & Reservations (4 tabs) | ✅ `LeadsScreen.tsx` |
| Screen 07 — Lead Detail | ✅ `LeadDetailScreen.tsx` |
| Screen 08 — Reservation Detail | ✅ `ReservationDetailScreen.tsx` |
| Screen 09 — Online Rental Detail | ✅ `RentalDetailScreen.tsx` |
| Screen 10 — Delinquency | ✅ `DelinquencyScreen.tsx` |
| Screen 11 — Access & Gate (+ gate-open confirm sheet) | ✅ `AccessScreen.tsx` |
| Screen 12 — More Menu | ✅ `MoreScreen.tsx` |
| Screen 13 — Notification Settings | ✅ `NotificationSettingsScreen.tsx` |
| Mock data | ✅ `src/data/mockData.ts` (ported from `app-data.jsx`) |

All 13 Phase 1 screens from the handoff are built. Remaining placeholders
(`Payments`, `Facilities`, `Settings`) are More-menu destinations the Phase 1
handoff did not spec. The real QuikStor logo is wired in (horizontal lockup on
Login, square mark in the header) from `assets/qs-logo-line.png` /
`assets/qs-logo-mark.png`.

## Known gaps / TODO

- **Fonts:** Poppins loads via `@expo-google-fonts/poppins`. **Satoshi** was
  referenced in the handoff but no font files were included, so it falls back to
  the system font (SF Pro / Roboto) per the handoff's own RN fallback note. To
  enable real Satoshi, drop the `.otf` files in `assets/fonts/`, register them in
  `App.tsx`'s `useFonts` call, and set `FF.satoshi*` in `src/theme/typography.ts`.
- **Logo assets:** `qs-logo-line.png` / `qs-logo-mark.png` were not in the
  handoff. The Expo placeholder icon stands in on the Login screen and header.
  Drop the real PNGs in `assets/` and update the `require()` paths.
- **Auth + data are mocked.** `AuthContext` uses a local flag and screens read
  `mockData.ts`. Real integration (handoff step 12) wires QuikStor credential
  auth and live API data — the existing Next.js app (`../`) can serve as the
  backend API.
- **Dark mode** is Phase 2 (not designed yet).
- See `BACKLOG.md` for deferred items (app launcher icon, Satoshi font, role gating).

## Layout

```
src/
  theme/        colors, typography, statusMap (design tokens)
  components/   shared UI primitives
  data/         types + mock data
  auth/         AuthContext (login state)
  navigation/   RootNavigator, BottomTabs, custom tab bar, param types
  screens/      LoginScreen, DashboardScreen, FacilitySwitcher, placeholders
```
