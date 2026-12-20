import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  signAdminSession,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email?.trim() ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "נא להזין דוא״ל וסיסמה" },
        { status: 400 }
      );
    }

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { error: "פרטי ההתחברות שגויים" },
        { status: 401 }
      );
    }

    const token = await signAdminSession(email);
    if (!token) {
      return NextResponse.json(
        { error: "שירות האימות אינו מוגדר (חסר SESSION_SECRET)" },
        { status: 503 }
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "שגיאה בעיבוד הבקשה" },
      { status: 400 }
    );
  }
}
