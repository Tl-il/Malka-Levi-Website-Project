import { NextResponse } from "next/server";
import {
  deleteBlogPostFromNeon,
  getAllBlogPostsFromNeon,
  upsertBlogPostInNeon,
} from "@/lib/blog-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const posts = await getAllBlogPostsFromNeon();
    return NextResponse.json({ posts }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[/api/admin/blog GET] error:", err);
    return NextResponse.json({ error: "שגיאה בטעינת המאמרים" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.title?.trim() || !body?.slug?.trim()) {
      return NextResponse.json({ error: "נא למלא כותרת ו-slug" }, { status: 400 });
    }
    const post = await upsertBlogPostInNeon(body);
    return NextResponse.json({ ok: true, post });
  } catch (err) {
    console.error("[/api/admin/blog POST] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בשמירת המאמר" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = (await req.json()) as { id?: string };
    if (!body.id) {
      return NextResponse.json({ error: "חסר מזהה מאמר" }, { status: 400 });
    }
    await deleteBlogPostFromNeon(body.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/blog DELETE] error:", err);
    return NextResponse.json({ error: "שגיאה במחיקת המאמר" }, { status: 500 });
  }
}
