---
name: project-web-dashboard
description: RETIRED Next.js PWA dashboard — deleted in the 2026-06-14 mobile-only pivot; code preserved in git, key reference for rebuilding the backend
metadata:
  type: project
---

**RETIRED (2026-06-14 mobile-only pivot).** The Next.js web dashboard was **deleted** from the working tree — the product is now mobile-only (see [[project-manager-app]]). There is no web frontend. The code is **preserved in git**, not lost, and is the reference for rebuilding the headless backend the mobile app needs:
- `git show main:src/lib/api-client.ts` — QuikStor API wrapper (all endpoints + the GET-with-body trick)
- `git show web-db-migration:src/lib/db.ts` / `:src/lib/encrypt.ts` / `:db/schema.sql` — Postgres credential storage + AES-256-GCM + schema
- Branches: `main` (original app) and `web-db-migration` (DB-backed auth WIP). `Public Gateway WebApi.json` (repo root) = QuikStor API spec.

The web app was a **Next.js 15 PWA**, mid-migration (2026-06-07) from localStorage credentials to a DB-backed multi-user model with Google OAuth (NextAuth 5, Postgres, `/api/companies`, `/api/auto-connect`). The setup-wizard migration was never finished. The mobile app instead uses email/password → a future `/api/mobile/login` (the Google OAuth web login is not carried forward).

**QuikStor API quirks:**
- Journal entries (revenue): GET with JSON body — must use `node:https`, not `fetch()` (WHATWG spec rejects GET bodies)
- Move-outs: no `MoveOutDateFrom/To` params — fetch all `Status=Terminated` leases, filter client-side by `moveOutDate`
- Token refresh: on 401 `TOKEN_EXPIRED`, auto-refresh with `refreshToken`; on failure, redirect to reconnect screen

**Key files:** `src/lib/api-client.ts`, `src/lib/db.ts`, `src/lib/encrypt.ts`, `auth.ts`, `db/schema.sql`

**How to apply:** When working on the existing Next.js repo, remember the auth migration is in progress. Don't overwrite the localStorage flow until the DB-backed flow is complete. The new React Native app (see [[project-manager-app]]) is a separate product — don't conflate.
