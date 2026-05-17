import { NextRequest, NextResponse } from "next/server";
import { loginUser, setSession } from "@/lib/auth-store";

export async function POST(request: NextRequest) {
  const { email, password } = (await request.json()) as { email?: string; password?: string };

  if (!email || !password) {
    return NextResponse.json({ error: "Identifiants requis." }, { status: 400 });
  }

  const user = await loginUser(email, password);
  if (!user) {
    return NextResponse.json({ error: "Identifiants invalides." }, { status: 401 });
  }

  await setSession(user);
  return NextResponse.json({ user });
}
