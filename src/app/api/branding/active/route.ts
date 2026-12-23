import { NextResponse } from "next/server";
import { getActiveBrandingMethodsFromNeon } from "@/lib/branding-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const methods = await getActiveBrandingMethodsFromNeon();
    return NextResponse.json({ methods }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ methods: [] }, { headers: { "Cache-Control": "no-store" } });
  }
}
