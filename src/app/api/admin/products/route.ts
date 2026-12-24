import { NextResponse } from "next/server";
import {
  deleteProductFromNeon,
  getMergedCatalogProductsFromNeon,
  syncAllCatalogProductsToNeon,
  toggleProductFieldInNeon,
  upsertProductInNeon,
} from "@/lib/admin-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { products, stats } = await getMergedCatalogProductsFromNeon();
    return NextResponse.json(
      { products, stats },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[/api/admin/products GET] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בטעינת המוצרים" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (body?.action === "sync_all") {
      const result = await syncAllCatalogProductsToNeon();
      return NextResponse.json({ ok: true, synced: result.synced });
    }
    if (!body?.sku || !body?.name_he || !body?.category_id) {
      return NextResponse.json({ error: "נא למלא מק״ט, שם מוצר וקטגוריה" }, { status: 400 });
    }
    const product = await upsertProductInNeon(body);
    return NextResponse.json({ ok: true, product });
  } catch (err) {
    console.error("[/api/admin/products POST] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בשמירת המוצר" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as {
      id?: string;
      sku?: string;
      field?: "is_active" | "is_featured" | "is_hidden" | "sort_order";
      value?: boolean | number;
    };
    if (!body.id || !body.field || body.value === undefined) {
      return NextResponse.json({ error: "חסרים פרטים לעדכון" }, { status: 400 });
    }
    await toggleProductFieldInNeon(body.id, body.field, body.value, body.sku);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/products PATCH] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בעדכון המוצר" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = (await req.json()) as { id?: string };
    if (!body.id) {
      return NextResponse.json({ error: "חסר מזהה מוצר" }, { status: 400 });
    }
    await deleteProductFromNeon(body.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/products DELETE] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה במחיקת המוצר" },
      { status: 500 }
    );
  }
}
