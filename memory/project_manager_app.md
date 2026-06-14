---
name: project-manager-app
description: QuikStor React Native manager app — platform, phase roadmap, build status, and design handoff status as of 2026-06-14
metadata:
  type: project
---

The QuikStor Manager App is a new **React Native** (iOS + Android) product — separate from the existing Next.js PWA — for facility managers and owners to run daily operations from their phones. The codebase lives in the **`manager-app/`** subfolder (Expo SDK 56 + TypeScript + React Navigation 7); the existing Next.js app at repo root is a different product and can later serve as the backend API.

**Build status (2026-06-14): Phase 1 UI complete.** All 13 V1 handoff screens are built in `manager-app/` (Login, Dashboard, Facility Switcher, Tenant Search, Tenant Detail, Leads & Reservations + Lead/Reservation/Rental detail, Delinquency, Access & Gate, More, Notification Settings). Design system (`src/theme/`) + shared component library (`src/components/`, incl. animated `Toggle`) fully built. Navigation: 5-tab bottom bar in a native stack (detail screens cover the tab bar). Real QuikStor logo wired (`assets/qs-logo-line.png` login, `qs-logo-mark.png` header). **Auth plumbing built (2026-06-14):** `AuthContext` now persists a session in `expo-secure-store` with auto-login; `signIn(email,password)` runs in **DEV_AUTH mode** (any creds → mock data) when `EXPO_PUBLIC_API_URL` is unset, else POSTs to the backend `/api/mobile/login`. So the app is fully testable on a device today without QuikStor. **Integration scope is in `manager-app/INTEGRATION_PLAN.md`:** RN → Next.js app as a backend-for-frontend (required because QuikStor's revenue endpoint is GET-with-body, which RN fetch can't do). Decisions: email/password login, target = QuikStor-credential auth via the BFF, but the **live connection needs the dev team** to implement `/api/mobile/login` (exchange email/pw → QuikStor token; open question whether QuikStor has email/pw login or the backend maps email→stored clientId/secret). **Data layer (Phase B, 2026-06-14):** React Query is wired (`@tanstack/react-query`). Hooks (`src/data/hooks.ts`) over a single switch point (`src/data/source.ts`): dev mode → mock data; live mode (when `EXPO_PUBLIC_API_URL` set) → BFF `/api/rollup` + `/api/dashboard`, mapping the web app's known response shapes. **Dashboard + Facility Switcher are wired to these hooks** (skeleton/error/pull-to-refresh; per-facility metrics). **Still mocked:** everything else — Tenant search/detail, Delinquency, Leads cluster read `src/data/mockData.ts` directly. Phases C/D (tenant balances, delinquency aging, leads, gate/access, push) depend on QuikStor capabilities that may not exist — flagged for confirmation. Next: Phase B step 7 (Reservations/Online Rentals → reservations/leases) then Phase C endpoints. Deferred in `manager-app/BACKLOG.md`: app launcher icon (needs solid-bg square), Satoshi font (falls back to system font — files weren't in handoff), role-based UI gating, pull-to-refresh. Non-spec'd More destinations (Payments/Facilities/Settings) are placeholders.

**Why:** The existing web dashboard is not optimized for mobile ops. The new app focuses exclusively on urgent, daily, mobile-relevant workflows (rentals, notifications, tenant lookup, gate access, delinquency).

**Three-phase roadmap:**
- **V1:** Today dashboard, tenant search, online rental/reservation notifications, leads, delinquency, basic gate/access visibility, role-based notification preferences
- **V2:** Facility map, walkthrough mode, work orders/tasks, owner approval queue, exception intelligence
- **V3:** Revenue management insights, AI operator copilot, advanced notification rules, staff accountability, review monitoring

**Key decisions (2026-06-14):**
- Platform: React Native (not continuing the PWA)
- Visual style: QuikStor brand guidelines (brand kit needed before hi-fi)
- Tablet layout: Responsive hybrid — mobile by default, split-pane on key screens (Dashboard, Tenant Search, Leads, Delinquency, Access)
- Phase coverage: All 3 phases fully specced in design handoff

**Design handoff:** `DESIGN_HANDOFF.md` — 23 screens across all phases, mobile + tablet layouts, component library spec, role-permission table, access control conditional logic.

**Access control gap:** Gate/access endpoints don't exist yet in the QuikStor API client (`src/lib/api-client.ts`). Access screens are fully designed but conditional — shown only when customer has access hardware configured. API endpoints TBD.

**How to apply:** When discussing the new mobile app, treat it as a separate React Native project. The existing Next.js PWA (`src/`) is a different product targeting browser/desktop. Don't conflate the two codebases.
