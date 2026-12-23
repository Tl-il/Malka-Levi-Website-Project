import { NextResponse } from "next/server";
import { getActivePromotionsFromNeon } from "@/lib/promotions-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const promotions = await getActivePromotionsFromNeon();
    return NextResponse.json(
      { promotions },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[/api/promotions/active GET] error:", err);
    return NextResponse.json(
      { promotions: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}
