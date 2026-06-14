# QuikStor Manager — API Integration Scope

Plan for replacing the mocked auth + `src/data/mockData.ts` with live QuikStor data.
Status: **scoping** (no integration code written yet). Phase 1 UI is complete on mocks.

---

## 1. Architecture decision: RN talks to a backend-for-frontend (BFF)

> **2026-06-14 update — mobile-only pivot.** The web dashboard UI and the Next.js
> app were deleted from the working tree (we're mobile-priority; no web frontend).
> The BFF still has to exist (see reasons below) but will be **rebuilt as a small
> headless API**. The prior Next.js backend is preserved in git and is what to port
> from: `git show nextjs-archive:src/lib/api-client.ts` (immutable tag),
> `git show web-db-migration:src/lib/db.ts`, `:src/lib/encrypt.ts`, `:db/schema.sql`;
> plus `Public Gateway WebApi.json` (repo root) for the QuikStor API spec. Where to host it (Expo Router API routes, a
> standalone serverless service, or a fresh minimal Next.js API) is TBD — the only
> hard requirement is a Node server that can issue the GET-with-body revenue call.

The React Native app should **not** call the QuikStor API directly. Reasons:

1. **GET-with-body.** QuikStor's revenue endpoint (`journal-entries`) requires a `GET`
   with a JSON body. RN's `fetch` (WHATWG, same as browsers) rejects GET bodies — only
   the existing Node `node:https` path (`src/lib/api-client.ts`) can call it.
2. **Secret safety.** QuikStor `clientSecret`s must never ship in the app bundle. They
   already live encrypted (AES-256-GCM) in Postgres behind the Next.js app.
3. **Reuse.** Token refresh, encryption, the API client, and the DB layer already exist
   server-side. Re-implementing them in RN would duplicate (and weaken) all of it.

So: **RN → Next.js API routes → QuikStor API.** The Next.js app becomes a
Backend-for-Frontend. This also lets us add mobile-shaped aggregate endpoints.

```
RN app  ──(Bearer app-session)──►  Next.js /api/mobile/*  ──(QuikStor token)──►  QuikStor API
   │                                       │
expo-secure-store                    Postgres (creds, tokens, prefs)
```

---

## 2. Auth model — the main open decision

**Conflict:** the handoff Login screen is **QuikStor email + password**. The Next.js app
today uses **Google OAuth**, and the actual QuikStor API uses **Client_Credentials
(clientId/clientSecret)** — not email/password. These three don't line up.

Options (need a decision — see questions at bottom):
- **A. Mobile QuikStor-credential login (matches handoff).** Add `POST /api/mobile/login`
  that accepts QuikStor credentials, calls `loginWithCredentials`, persists the
  QuikStor token, and returns a signed **app session token** (JWT) the app stores in
  `expo-secure-store` and sends as `Authorization: Bearer`. Requires knowing whether
  QuikStor exposes an email/password login or only clientId/secret (likely the latter —
  in which case the Login screen collects clientId/secret, or a QuikStor account login
  that maps to them).
- **B. Google OAuth on mobile** via `expo-auth-session`, reusing the existing NextAuth
  setup. Contradicts the handoff ("no social login") and is heavier on mobile.

**Recommendation: A.** It matches the handoff and the QuikStor credential model; the only
unknown is the exact credential type, which is a QuikStor-account question.

### Decisions (2026-06-14)
- **Login fields: email + password** (Login screen stays as designed).
- **Target auth: option A** (QuikStor-credential login via the BFF), but the live
  connection requires the **dev team** to wire the QuikStor token exchange — there's no
  API access available to build/test it end-to-end yet.
- **Testing now: DEV_AUTH mode is implemented.** With no `EXPO_PUBLIC_API_URL` set, any
  non-empty email/password logs in and the app runs on bundled mock data. This unblocks
  testing the whole UI on a device today. Setting `EXPO_PUBLIC_API_URL` flips to live mode.

### Client-side auth — DONE (testable today)
- `expo-secure-store` session persistence (`src/auth/session.ts`) → auto-login on relaunch.
- `AuthContext` (`src/auth/AuthContext.tsx`): `signIn(email, password)` is async, dev-mode
  vs live based on `DEV_AUTH`; `signOut` clears the session (wired to More → Sign Out).
- `src/api/client.ts`: Bearer-token `fetch` wrapper + `ApiError` (status/code) for the
  401 `TOKEN_EXPIRED` contract.
- Session-restore loading state in `RootNavigator`.

### Backend contract for the dev team — TODO
Implement `POST /api/mobile/login` on the Next.js app:
- **Request:** `{ "email": string, "password": string }`
- **Response 200:** `{ "token": string, "name"?: string }` — `token` is an app session
  token (e.g. a signed JWT) the app stores in secure-store and sends as
  `Authorization: Bearer <token>` on every subsequent call.
- **Response 401:** `{ "error": string }` (bad credentials) → shown inline on Login.
- **Server responsibility:** exchange email/password for a QuikStor token. **Open question
  for the dev team:** does QuikStor expose an email/password login, or must the backend map
  the email to stored `clientId`/`clientSecret` (the existing `loginWithCredentials`
  Client_Credentials flow) and look those up? This determines the server implementation.
- Keep QuikStor tokens **server-side** (Postgres / signed in the app JWT), refresh on
  `TOKEN_EXPIRED`; the app shows the reconnect UX on hard failure.

Token handling for mobile:
- App session token in `expo-secure-store` (not AsyncStorage). ✅ done.

---

## 3. Data coverage — what maps vs what's missing

| RN screen | Backend today | Gap |
|-----------|---------------|-----|
| Dashboard (02) — revenue, move-ins, move-outs, reservations, occupancy | ✅ `/api/dashboard` already returns these | Delinquent balance, failed autopay, leads count, gate status **not** available |
| Facility Switcher (03) | ✅ facilities + per-facility occupancy (`/api/rollup`) | Per-facility "alert/gate" status missing |
| Reservations list / Reservation Detail (08) | ✅ `getReservations` | Quoted rate, promo, expiry urgency partial |
| Online Rentals / Rental Detail (09) | ⚠️ derivable from `getLeases` (leadSource) | "payment/lease/access complete" flags not modeled |
| Tenant Search (04) + Tenant Detail (05) | ⚠️ notes only (`getTenantNotes`) | **No** tenant search, balances, units, autopay, gate code, documents |
| Delinquency (10) | ❌ none | Needs ledger/aging + stage + gate-lock data |
| Leads (06) + Lead Detail (07) | ❌ none (reservations ≠ leads) | Needs a QuikStor leads endpoint — may not exist |
| Access & Gate (11) | ❌ none | Gate controllers/events/manual-open — hardware API, **may not exist** (already flagged in project notes) |
| Notification Settings (13) | ❌ none | Needs a prefs table + push (APNs/FCM via Expo) |
| More (12) | n/a static | profile from session |

---

## 4. Phased implementation

**Phase A — Plumbing (no new QuikStor endpoints). ✅ DONE (dev-testable).**
1. ✅ `expo-secure-store` + `EXPO_PUBLIC_API_URL` config (`src/config.ts`).
2. ✅ `src/api/client.ts`: Bearer `fetch` wrapper + `ApiError` (status/code).
3. ✅ `@tanstack/react-query` provider (`App.tsx`) + query hooks (`src/data/hooks.ts`);
   loading → skeleton (`Skeleton` component), error → retry card.
4. ✅ Real `AuthContext` (secure-store, auto-login, dev mode); Sign Out wired.
   `POST /api/mobile/login` is the backend's job (contract above).

**Phase B — Wire the screens that already have data. ◑ IN PROGRESS.**
5. ✅ Facility list/switcher → `fetchFacilities` (dev: mock; live: `/api/rollup`).
6. ✅ Dashboard → `useDashboard` (dev: mock built per facility; live: `/api/dashboard`
   for revenue/move-ins/move-outs/reservations/occupancy). Delinquency/leads/gate
   cards render with placeholder values until Phase C/D. Pull-to-refresh + skeleton +
   error states wired. Switching facilities now re-queries.
7. ⏳ Reservations + Online Rentals tabs and their detail screens → reservations/leases.
   (Tenant search/detail + delinquency lists still read mock until Phase C endpoints.)

The data layer switches dev↔live in one place (`src/data/source.ts`): when
`EXPO_PUBLIC_API_URL` is set, the hooks call the BFF; otherwise they resolve from mock.
The live branches are written against the web app's known `/api/rollup` /
`/api/dashboard` response shapes — the dev team only needs to expose those over the
Bearer/mobile auth (the JSON shape can stay identical).

**Phase C — New backend endpoints against the existing QuikStor API.**
8. Tenant search + detail: new `/api/mobile/tenants` (end-users + ledger/balances + units).
   Requires confirming which QuikStor endpoints expose balances/units/autopay.
9. Delinquency: `/api/mobile/delinquency` (aging/ledger). Requires QuikStor aging data.
10. Notes write-back (add note) → QuikStor notes POST (read endpoint already exists).

**Phase D — Capability-dependent (needs QuikStor answers / extra infra).**
11. Leads — only if QuikStor has a leads API distinct from reservations.
12. Access/Gate — only if QuikStor exposes gate hardware control + events.
13. Notification prefs persistence (new Postgres table) + push via Expo Notifications (APNs/FCM).

---

## 5. Risks / unknowns to confirm with QuikStor
- Exact mobile credential type (email/password vs clientId/secret).
- Whether QuikStor exposes: tenant balances/ledger, delinquency aging, a leads API,
  and any gate/access-control API. Phases C/D depend on these.
- CORS is irrelevant (RN has none), but rate limits on the BFF aggregate calls should be checked.

---

## 6. First concrete step (once auth model is chosen)
Phase A in full (secure-store, API client, React Query, `/api/mobile/login`, real
`AuthContext`) + Phase B step 5 (facility switcher on live data) — a thin vertical slice
proving the end-to-end path before fanning out to all screens.
