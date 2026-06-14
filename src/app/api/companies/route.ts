import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import {
  upsertCompanyCredentials,
  upsertFacilities,
  deleteCompany,
} from "@/lib/db";
import { encrypt } from "@/lib/encrypt";
import type { StoredFacility } from "@/lib/types";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
  }

  const body = await req.json() as {
    companyCode: string;
    companyName: string;
    clientId: string;
    clientSecret: string;
    facilities: StoredFacility[];
  };

  const { companyCode, companyName, clientId, clientSecret, facilities } = body;
  if (!companyCode || !clientId || !clientSecret) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const clientSecretEnc = encrypt(clientSecret);
  await upsertCompanyCredentials(
    session.user.id,
    companyCode.toUpperCase(),
    companyName || companyCode.toUpperCase(),
    clientId,
    clientSecretEnc
  );

  if (facilities?.length > 0) {
    await upsertFacilities(session.user.id, companyCode.toUpperCase(), facilities);
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
  }

  const { companyCode } = await req.json() as { companyCode: string };
  if (!companyCode) {
    return NextResponse.json({ error: "Missing companyCode" }, { status: 400 });
  }

  await deleteCompany(session.user.id, companyCode);
  return NextResponse.json({ ok: true });
}
