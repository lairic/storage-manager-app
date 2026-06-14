---
name: project-web-dashboard
description: Existing Next.js PWA dashboard — architecture, auth migration status, and QuikStor API notes
metadata:
  type: project
---

The existing app in this repo is a **Next.js 15 PWA** dashboard for QuikStor customers. It is separate from the new React Native manager app.

**Current state (2026-06-07):** Mid-migration from localStorage credential storage to DB-backed multi-user model with Google OAuth.
- Old: credentials encrypted in localStorage, tokens in HttpOnly cookies
- New (uncommitted WIP): Google OAuth (NextAuth.js 5), PostgreSQL (AES-256-GCM encrypted credentials), `/api/companies` CRUD, `/api/auto-connect` auto-load on login
- Setup wizard still uses localStorage — needs migration to `/api/companies`

**QuikStor API quirks:**
- Journal entries (revenue): GET with JSON body — must use `node:https`, not `fetch()` (WHATWG spec rejects GET bodies)
- Move-outs: no `MoveOutDateFrom/To` params — fetch all `Status=Terminated` leases, filter client-side by `moveOutDate`
- Token refresh: on 401 `TOKEN_EXPIRED`, auto-refresh with `refreshToken`; on failure, redirect to reconnect screen

**Key files:** `src/lib/api-client.ts`, `src/lib/db.ts`, `src/lib/encrypt.ts`, `auth.ts`, `db/schema.sql`

**How to apply:** When working on the existing Next.js repo, remember the auth migration is in progress. Don't overwrite the localStorage flow until the DB-backed flow is complete. The new React Native app (see [[project-manager-app]]) is a separate product — don't conflate.
