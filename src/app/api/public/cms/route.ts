import { NextResponse } from "next/server";
import { getSiteSettingsFromNeon } from "@/lib/admin-db";
import { getCmsSql } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const settings = await getSiteSettingsFromNeon();
    let navigation: Array<{
      id: string;
      location: string;
      label_he: string;
      url: string;
      open_new_tab: boolean;
    }> = [];
    try {
      const sql = await getCmsSql();
      navigation = (await sql`
        SELECT id, location, label_he, url, open_new_tab
        FROM navigation_items
        WHERE is_active = true
        ORDER BY sort_order ASC
      `) as typeof navigation;
    } catch {
      navigation = [];
    }
    return NextResponse.json(
      { settings, navigation },
      { headers: { "Cache-Control": "public, max-age=60" } }
    );
  } catch {
    return NextResponse.json(
      { settings: null, navigation: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}
