import { NextResponse } from "next/server";
import {
  getCategoriesFromNeon,
  upsertCategoryInNeon,
} from "@/lib/admin-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const categories = await getCategoriesFromNeon();
    return NextResponse.json({ categories }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[/api/admin/categories GET] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בטעינת הקטגוריות" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    if (!body?.slug || !body?.name_he) {
      return NextResponse.json({ error: "חסרים slug או שם קטגוריה" }, { status: 400 });
    }
    const category = await upsertCategoryInNeon(body);
    return NextResponse.json({ ok: true, category });
  } catch (err) {
    console.error("[/api/admin/categories PUT] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בשמירת הקטגוריה" },
      { status: 500 }
    );
  }
}
