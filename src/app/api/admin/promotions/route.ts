import { NextResponse } from "next/server";
import {
  deletePromotionFromNeon,
  getAllPromotionsFromNeon,
  togglePromotionActiveInNeon,
  upsertPromotionInNeon,
} from "@/lib/promotions-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const promotions = await getAllPromotionsFromNeon();
    return NextResponse.json({ promotions }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[/api/admin/promotions GET] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בטעינת הבאנרים" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.title?.trim()) {
      return NextResponse.json({ error: "נא להזין כותרת לבאנר" }, { status: 400 });
    }
    const promotion = await upsertPromotionInNeon(body);
    return NextResponse.json({ ok: true, promotion });
  } catch (err) {
    console.error("[/api/admin/promotions POST] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בשמירת הבאנר" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as { id?: string; is_active?: boolean };
    if (!body.id || typeof body.is_active !== "boolean") {
      return NextResponse.json({ error: "חסרים פרטים לעדכון" }, { status: 400 });
    }
    await togglePromotionActiveInNeon(body.id, body.is_active);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/promotions PATCH] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בעדכון הבאנר" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = (await req.json()) as { id?: string };
    if (!body.id) {
      return NextResponse.json({ error: "חסר מזהה באנר" }, { status: 400 });
    }
    await deletePromotionFromNeon(body.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/promotions DELETE] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה במחיקת הבאנר" },
      { status: 500 }
    );
  }
}
