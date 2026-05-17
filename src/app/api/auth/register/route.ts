import { NextRequest, NextResponse } from "next/server";
import { createUser, setSession } from "@/lib/auth-store";

export async function POST(request: NextRequest) {
  const { name, email, password } = (await request.json()) as { name?: string; email?: string; password?: string };

  if (!email || !password || password.length < 6) {
    return NextResponse.json({ error: "Email et mot de passe de 6 caractères minimum requis." }, { status: 400 });
  }

  const user = await createUser(name ?? "", email, password);
  await setSession(user);
  return NextResponse.json({ user });
}
