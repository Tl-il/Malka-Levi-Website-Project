import { NextResponse } from "next/server";
import {
  deleteLeadFromNeon,
  getLeadsFromNeon,
  updateLeadStatusInNeon,
} from "@/lib/leads-db";

export async function GET() {
  try {
    const leads = await getLeadsFromNeon();
    return NextResponse.json({ leads });
  } catch (err) {
    console.error("[/api/admin/leads GET] error:", err);
    return NextResponse.json({ error: "שגיאה בטעינת הפניות" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as { id?: string; status?: string };
    if (!body.id || !body.status) {
      return NextResponse.json({ error: "חסרים פרטים לעדכון" }, { status: 400 });
    }
    await updateLeadStatusInNeon(body.id, body.status);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/leads PATCH] error:", err);
    return NextResponse.json({ error: "שגיאה בעדכון הסטטוס" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const body = (await req.json()) as { id?: string };
    if (!body.id) {
      return NextResponse.json({ error: "חסר מזהה פנייה" }, { status: 400 });
    }
    await deleteLeadFromNeon(body.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/leads DELETE] error:", err);
    return NextResponse.json({ error: "שגיאה במחיקת הפנייה" }, { status: 500 });
  }
}
