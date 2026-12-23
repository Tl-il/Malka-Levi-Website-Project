import { NextResponse } from "next/server";
import {
  getSiteSettingsFromNeon,
  upsertSiteSettingsInNeon,
} from "@/lib/admin-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const settings = await getSiteSettingsFromNeon();
    return NextResponse.json({ settings }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[/api/admin/settings GET] error:", err);
    return NextResponse.json({ error: "שגיאה בטעינת ההגדרות מ-Neon" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const saved = await upsertSiteSettingsInNeon(body);
    return NextResponse.json({ ok: true, settings: saved });
  } catch (err) {
    console.error("[/api/admin/settings PUT] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בשמירת ההגדרות" },
      { status: 500 }
    );
  }
}
