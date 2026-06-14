import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getCompaniesByUserId } from "@/lib/db";
import { decrypt } from "@/lib/encrypt";
import { loginWithCredentials } from "@/lib/api-client";
import { parseTokens, serializeTokens, setToken } from "@/lib/tokens";
import type { StoredCompany } from "@/lib/types";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
  }

  const companies = await getCompaniesByUserId(session.user.id);
  if (companies.length === 0) {
    return NextResponse.json({ ok: true, companies: [] });
  }

  const stored: StoredCompany[] = [];
  const existing = parseTokens(req.headers.get("cookie"));
  let tokenMap = { ...existing };

  for (const company of companies) {
    try {
      const clientSecret = decrypt(company.client_secret_enc);
      const result = await loginWithCredentials(company.client_id, clientSecret);
      tokenMap = setToken(tokenMap, company.company_code, {
        token: result.token,
        refreshToken: result.refreshToken,
        expiresAt: Date.now() + result.expiresIn * 1000,
      });
      stored.push({
        id: company.id,
        name: company.company_name,
        companyCode: company.company_code,
        clientId: company.client_id,
        facilities: company.facilities,
        addedAt: new Date(company.created_at).getTime(),
      });
    } catch {
      // Skip companies that fail to authenticate
    }
  }

  return NextResponse.json(
    { ok: true, companies: stored },
    { headers: { "Set-Cookie": serializeTokens(tokenMap) } }
  );
}
