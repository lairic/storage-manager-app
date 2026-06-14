import { Pool, type PoolClient } from "pg";
import type { StoredFacility } from "./types";

let _pool: Pool | null = null;

function getPool(): Pool {
  if (!_pool) {
    _pool = new Pool({
      connectionString: process.env.POSTGRES_URL_NON_POOLING ?? process.env.POSTGRES_URL,
      ssl: { rejectUnauthorized: false },
      max: 3,
    });
  }
  return _pool;
}

async function withClient<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();
  try {
    return await fn(client);
  } finally {
    client.release();
  }
}

// ── Types ─────────────────────────────────────────────────────────────────────

export interface DbCompany {
  id: string;
  user_id: string;
  company_code: string;
  company_name: string;
  client_id: string;
  client_secret_enc: string;
  created_at: string;
  facilities: StoredFacility[];
}

// ── Companies ─────────────────────────────────────────────────────────────────

export async function getCompaniesByUserId(userId: string): Promise<DbCompany[]> {
  return withClient(async (client) => {
    const cRes = await client.query<Omit<DbCompany, "facilities">>(
      `SELECT id, user_id, company_code, company_name, client_id, client_secret_enc, created_at
       FROM company_credentials WHERE user_id = $1 ORDER BY created_at`,
      [userId]
    );
    const fRes = await client.query<{
      company_code: string; facility_code: string; facility_id: string;
      facility_name: string; time_zone_id: string; is_active: boolean;
    }>(
      `SELECT company_code, facility_code, facility_id, facility_name, time_zone_id, is_active
       FROM facility_config WHERE user_id = $1 ORDER BY company_code, sort_order, facility_code`,
      [userId]
    );
    return cRes.rows.map((c) => ({
      ...c,
      facilities: fRes.rows
        .filter((f) => f.company_code === c.company_code)
        .map((f) => ({
          facilityCode: f.facility_code,
          facilityId: f.facility_id,
          name: f.facility_name,
          timeZoneId: f.time_zone_id,
          isActive: f.is_active,
        })),
    }));
  });
}

export async function upsertCompanyCredentials(
  userId: string,
  companyCode: string,
  companyName: string,
  clientId: string,
  clientSecretEnc: string
): Promise<void> {
  return withClient(async (client) => {
    await client.query(
      `INSERT INTO company_credentials
         (user_id, company_code, company_name, client_id, client_secret_enc, updated_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       ON CONFLICT (user_id, company_code) DO UPDATE SET
         company_name = EXCLUDED.company_name,
         client_id = EXCLUDED.client_id,
         client_secret_enc = EXCLUDED.client_secret_enc,
         updated_at = NOW()`,
      [userId, companyCode, companyName, clientId, clientSecretEnc]
    );
  });
}

export async function upsertFacilities(
  userId: string,
  companyCode: string,
  facilities: StoredFacility[]
): Promise<void> {
  return withClient(async (client) => {
    await client.query(
      `DELETE FROM facility_config WHERE user_id = $1 AND company_code = $2`,
      [userId, companyCode]
    );
    for (let i = 0; i < facilities.length; i++) {
      const f = facilities[i];
      await client.query(
        `INSERT INTO facility_config
           (user_id, company_code, facility_code, facility_id, facility_name, time_zone_id, is_active, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [userId, companyCode, f.facilityCode, f.facilityId, f.name, f.timeZoneId, f.isActive, i]
      );
    }
  });
}

export async function deleteCompany(userId: string, companyCode: string): Promise<void> {
  return withClient(async (client) => {
    await client.query(
      `DELETE FROM company_credentials WHERE user_id = $1 AND company_code = $2`,
      [userId, companyCode]
    );
    await client.query(
      `DELETE FROM facility_config WHERE user_id = $1 AND company_code = $2`,
      [userId, companyCode]
    );
  });
}

export async function updateUserImage(userId: string, imageUrl: string): Promise<void> {
  return withClient(async (client) => {
    await client.query(`UPDATE users SET image = $1 WHERE id = $2`, [imageUrl, userId]);
  });
}

export async function updateUserName(userId: string, name: string): Promise<void> {
  return withClient(async (client) => {
    await client.query(`UPDATE users SET name = $1 WHERE id = $2`, [name, userId]);
  });
}
