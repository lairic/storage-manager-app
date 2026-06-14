# QuikStor Manager — Claude Code Context

## What this project is

A **mobile-first React Native app** for QuikStor facility managers and owners to
run daily operations from their phone: today's activity, tenant lookup, leads &
reservations, delinquency, and gate/access — with single-facility and
multi-facility views.

**Audience:** QuikStor customers (storage facility managers, owners, regional managers).
**The app lives in [`manager-app/`](manager-app/)** — an Expo (SDK 56) + TypeScript app.
Run/view it via Expo Go or an emulator (`cd manager-app && npx expo start`).

> **2026-06-14 — mobile-only pivot.** The project was previously a Next.js PWA. We
> deleted the web dashboard UI to focus on the React Native app. There is no web
> frontend. A backend (see below) still has to exist but will be (re)built as a
> small headless API the app calls — it is not in this repo's working tree yet.

## Tech stack (the app)

- **Expo SDK 56 + React Native 0.85 + React 19 + TypeScript**
- **Navigation:** React Navigation 7 (bottom tabs + native stack)
- **Data:** `@tanstack/react-query` over a dev-mock ↔ live-BFF switch (`manager-app/src/data/source.ts`)
- **Auth:** `expo-secure-store` session; dev-login mode + a structured live `/api/mobile/login` path
- **Icons/SVG:** `react-native-svg`; **Fonts:** Poppins (Satoshi falls back to system)

See `manager-app/README.md` for structure and `manager-app/INTEGRATION_PLAN.md` for
the backend plan. Deferred items are in `manager-app/BACKLOG.md`.

## Backend (to be rebuilt)

The app cannot call QuikStor directly (see API notes below), so a small backend-for-frontend
is required. The previous Next.js implementation was removed from this branch but is
**preserved in git** — port from it when rebuilding:
- `git show nextjs-archive:src/lib/api-client.ts` — QuikStor API wrapper (all endpoints, incl. the GET-with-body trick)
- `git show web-db-migration:src/lib/db.ts` / `:src/lib/encrypt.ts` — Postgres credential storage + AES-256-GCM
- `git show web-db-migration:db/schema.sql` — DB schema
- Tag `nextjs-archive` (immutable) holds the full prior backend; branch `web-db-migration` holds the DB-backed auth WIP. Use these, not `main`, since `main` may later receive the deletion.
- `Public Gateway WebApi.json` (repo root) — the QuikStor API spec.

## QuikStor API notes (carry these into the new backend)

- **Journal entries (revenue):** GET with a JSON body — non-standard. Must use `node:https`,
  not `fetch()` (WHATWG spec, and React Native, reject GET bodies). **This is the main reason
  a server-side backend is required.**
- **Move-outs:** API doesn't support `MoveOutDateFrom/To`. Fetch all `Status=Terminated`
  leases and filter client-side by `moveOutDate`.
- **Auth:** QuikStor uses a Client_Credentials grant (clientId/clientSecret) → token + refresh.
  The mobile login is **email/password**; the backend maps that to a QuikStor token
  (open question: does QuikStor expose email/password login, or does the backend look up
  stored clientId/secret by email — see INTEGRATION_PLAN).
- **Token refresh:** on 401 `TOKEN_EXPIRED`, refresh with `refreshToken`; on failure → reconnect UX.

## Environment variables

- App: `EXPO_PUBLIC_API_URL` (unset = dev-mock mode; set = live backend).
- Backend (when rebuilt): QuikStor base URL, `ENCRYPTION_KEY` (64 hex), DB connection string,
  and the mobile session-signing secret.

## Timeline

After completing meaningful work, append a `## YYYY-MM-DD` entry to `_TIMELINE.md` (newest first).

- **Belongs:** features built, bugs fixed, integrations connected, architectural decisions.
- **Does NOT belong:** dependency updates, minor config tweaks, file renames.
