import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { updateUserName } from "@/lib/db";

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
  }

  const { name } = await req.json() as { name?: string };
  if (name !== undefined) {
    await updateUserName(session.user.id, name.trim());
  }

  return NextResponse.json({ ok: true });
}
