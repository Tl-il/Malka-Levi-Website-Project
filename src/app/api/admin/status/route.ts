import { NextResponse } from "next/server";
import { getAdminDashboardStatsFromNeon } from "@/lib/admin-db";

export const dynamic = "force-dynamic";

export async function GET() {
  const stats = await getAdminDashboardStatsFromNeon();
  return NextResponse.json(stats, {
    headers: { "Cache-Control": "no-store" },
  });
}
