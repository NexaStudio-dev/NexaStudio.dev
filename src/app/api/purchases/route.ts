import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-store";
import { getPurchasesForEmail } from "@/lib/purchase-store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ purchases: [] }, { status: 401 });
  return NextResponse.json({ purchases: await getPurchasesForEmail(user.email) });
}
