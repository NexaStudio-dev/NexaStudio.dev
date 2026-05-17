import { NextRequest, NextResponse } from "next/server";
import { createUser, setSession } from "@/lib/auth-store";
import { getSetupState, markInstalled } from "@/lib/setup-store";

export async function POST(request: NextRequest) {
  const current = await getSetupState();
  if (current.installed) {
    return NextResponse.json({ error: "Le site est déjà installé." }, { status: 409 });
  }

  const body = (await request.json()) as {
    siteName?: string;
    domain?: string;
    adminName?: string;
    adminEmail?: string;
    adminPassword?: string;
  };

  if (!body.adminEmail || !body.adminPassword || body.adminPassword.length < 10) {
    return NextResponse.json({ error: "Admin email et mot de passe de 10 caractères minimum requis." }, { status: 400 });
  }

  const user = await createUser(body.adminName || "Admin", body.adminEmail, body.adminPassword, "admin");
  await markInstalled(body.siteName || "NexoStudio", body.domain || "nexastudio.dev");
  await setSession(user);

  return NextResponse.json({ ok: true, user });
}
