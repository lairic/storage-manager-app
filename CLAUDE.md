# Storage Manager App — Claude Code Context

## What this project is

A **mobile-first PWA dashboard** for QuikStor users to connect to the QuikStor API and monitor key facility metrics on their phone. Supports single-facility and multi-facility rollup views with real-time data: revenue, move-ins, move-outs, reservations, and occupancy.

**Audience:** QuikStor customers (storage facility managers and operators).
**Deployment:** Vercel. **Repo:** GitHub.

## Tech stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Auth:** NextAuth.js 5 — Google OAuth + PostgreSQL session storage
- **Database:** PostgreSQL (company credentials + user sessions); AES-256-GCM encryption for secrets
- **Styling:** Tailwind CSS v4 + custom CSS modules
- **Data fetching:** React Query (`@tanstack/react-query`)
- **Drag-and-drop:** `@dnd-kit/sortable`
- **File storage:** Vercel Blob (user avatars)
- **PWA:** Web App Manifest for standalone mobile install

## Architecture

```
Google OAuth (NextAuth) → PostgreSQL (encrypted credentials) → Quikstor API
                                         ↓
                              React Query → Dashboard UI
```

### Auth model (mid-migration as of 2026-06-07)
The app is transitioning from localStorage-based credential storage to a database-backed multi-user model:
- **Old (committed):** credentials encrypted in browser localStorage, tokens in HttpOnly cookies
- **New (WIP, uncommitted):** Google OAuth login, credentials stored per-user in PostgreSQL (AES-256-GCM), auto-loaded on session start

The setup wizard still uses localStorage and needs to be migrated to `/api/companies`.

## Key files

| File | Purpose |
|------|---------|
| `src/lib/api-client.ts` | Quikstor API wrapper (all endpoints) |
| `src/lib/db.ts` | PostgreSQL queries for company credentials |
| `src/lib/encrypt.ts` | AES-256-GCM encryption/decryption |
| `auth.ts` | NextAuth configuration (Google provider) |
| `db/schema.sql` | Database schema — must be run once in production |
| `src/app/(dashboard)/dashboard/page.tsx` | Multi-facility rollup view |
| `src/app/(dashboard)/facility/[...]/page.tsx` | Single-facility detail |
| `src/app/settings/page.tsx` | Company/facility/card management |
| `src/app/setup/page.tsx` | Company setup wizard |
| `middleware.ts` | Route guards |

## Quikstor API notes

- **Journal entries (revenue):** Uses GET with a JSON body — non-standard. Must use `node:https`, not `fetch()` (WHATWG spec rejects GET bodies).
- **Move-outs:** API doesn't support `MoveOutDateFrom/To` params. Fetch all `Status=Terminated` leases, filter client-side by `moveOutDate`.
- **Token refresh:** On 401 `TOKEN_EXPIRED`, auto-refresh with `refreshToken`. On failure, redirect to reconnect screen.

## Environment variables needed

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string |
| `ENCRYPTION_KEY` | 64 hex chars — AES-256-GCM key for encrypting API secrets |
| `AUTH_SECRET` | NextAuth secret |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob (avatar uploads) |

## Timeline

After completing meaningful work in this project, append a `## YYYY-MM-DD` entry to `_TIMELINE.md` (newest first).

- **Belongs in the timeline:** features built, bugs fixed, integrations connected, architectural decisions, migrations run.
- **Does NOT belong:** dependency updates, minor config tweaks, file renames.
