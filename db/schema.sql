-- ── Auth.js required tables ───────────────────────────────────────────────────
-- Run this once in your Vercel Postgres / Neon SQL editor

CREATE TABLE IF NOT EXISTS "users" (
  "id"            TEXT        NOT NULL DEFAULT gen_random_uuid()::TEXT,
  "name"          TEXT,
  "email"         TEXT        UNIQUE,
  "emailVerified" TIMESTAMPTZ,
  "image"         TEXT,
  "created_at"    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "accounts" (
  "userId"            TEXT NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "type"              TEXT NOT NULL,
  "provider"          TEXT NOT NULL,
  "providerAccountId" TEXT NOT NULL,
  "refresh_token"     TEXT,
  "access_token"      TEXT,
  "expires_at"        INTEGER,
  "token_type"        TEXT,
  "scope"             TEXT,
  "id_token"          TEXT,
  "session_state"     TEXT,
  PRIMARY KEY ("provider", "providerAccountId")
);

CREATE TABLE IF NOT EXISTS "sessions" (
  "sessionToken" TEXT        NOT NULL,
  "userId"       TEXT        NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "expires"      TIMESTAMPTZ NOT NULL,
  PRIMARY KEY ("sessionToken")
);

CREATE TABLE IF NOT EXISTS "verification_tokens" (
  "identifier" TEXT        NOT NULL,
  "token"      TEXT        NOT NULL,
  "expires"    TIMESTAMPTZ NOT NULL,
  PRIMARY KEY ("identifier", "token")
);

-- ── Quikstor company credentials (per user) ───────────────────────────────────

CREATE TABLE IF NOT EXISTS "company_credentials" (
  "id"                UUID        NOT NULL DEFAULT gen_random_uuid(),
  "user_id"           TEXT        NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "company_code"      TEXT        NOT NULL,
  "company_name"      TEXT        NOT NULL,
  "client_id"         TEXT        NOT NULL,
  "client_secret_enc" TEXT        NOT NULL,  -- AES-256-GCM encrypted
  "created_at"        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at"        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  UNIQUE ("user_id", "company_code")
);

-- ── Facility configuration (per user + company) ───────────────────────────────

CREATE TABLE IF NOT EXISTS "facility_config" (
  "id"            UUID        NOT NULL DEFAULT gen_random_uuid(),
  "user_id"       TEXT        NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "company_code"  TEXT        NOT NULL,
  "facility_code" TEXT        NOT NULL,
  "facility_id"   TEXT        NOT NULL,
  "facility_name" TEXT        NOT NULL,
  "time_zone_id"  TEXT        NOT NULL,
  "is_active"     BOOLEAN     NOT NULL DEFAULT TRUE,
  "sort_order"    INTEGER     NOT NULL DEFAULT 0,
  "created_at"    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  UNIQUE ("user_id", "company_code", "facility_code")
);
