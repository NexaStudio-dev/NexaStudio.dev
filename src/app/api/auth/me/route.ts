import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-store";

export async function GET() {
  return NextResponse.json({ user: await getCurrentUser() });
}
