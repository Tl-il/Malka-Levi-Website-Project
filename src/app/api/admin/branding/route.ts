import { NextResponse } from "next/server";
import {
  deleteBrandingMethodFromNeon,
  getAllBrandingMethodsFromNeon,
  upsertBrandingMethodInNeon,
} from "@/lib/branding-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const methods = await getAllBrandingMethodsFromNeon();
    return NextResponse.json({ methods }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[/api/admin/branding GET] error:", err);
    return NextResponse.json({ error: "שגיאה בטעינת שיטות המיתוג" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.key?.trim() || !body?.label_he?.trim()) {
      return NextResponse.json({ error: "נא למלא מפתח ושם בעברית" }, { status: 400 });
    }
    const method = await upsertBrandingMethodInNeon(body);
    return NextResponse.json({ ok: true, method });
  } catch (err) {
    console.error("[/api/admin/branding POST] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בשמירת שיטת המיתוג" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = (await req.json()) as { id?: string };
    if (!body.id) {
      return NextResponse.json({ error: "חסר מזהה שיטת מיתוג" }, { status: 400 });
    }
    await deleteBrandingMethodFromNeon(body.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/branding DELETE] error:", err);
    return NextResponse.json({ error: "שגיאה במחיקת שיטת המיתוג" }, { status: 500 });
  }
}
