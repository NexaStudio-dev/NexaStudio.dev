import { NextResponse } from "next/server";
import { getSetupState } from "@/lib/setup-store";

export async function GET() {
  return NextResponse.json(await getSetupState());
}
