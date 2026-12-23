import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from "@/lib/admin-auth";

let redirectCache: {
  expiresAt: number;
  items: Array<{ source_path: string; target_path: string; status_code: number }>;
} = { expiresAt: 0, items: [] };

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin") && !pathname.startsWith("/api") && !pathname.startsWith("/_next")) {
    try {
      const now = Date.now();
      if (now > redirectCache.expiresAt) {
        const { getCmsSql } = await import("@/lib/cms-db");
        const sql = await getCmsSql();
        const rows = (await sql`
          SELECT source_path, target_path, status_code FROM redirects WHERE is_active = true
        `) as typeof redirectCache.items;
        redirectCache = { expiresAt: now + 60_000, items: rows };
      }
      const match = redirectCache.items.find((r) => r.source_path === pathname);
      if (match) {
        const dest = match.target_path.startsWith("http")
          ? match.target_path
          : new URL(match.target_path, request.url).toString();
        return NextResponse.redirect(dest, match.status_code === 302 ? 302 : 301);
      }
    } catch {
      // Safe fallback if DB unavailable
    }
  }

  const isPublicAdminAuth =
    pathname === "/admin/login" ||
    pathname === "/api/admin/login" ||
    pathname === "/api/admin/logout";

  if (isPublicAdminAuth) {
    return NextResponse.next();
  }

  const isAdminPage = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  // Double-locked local dev preview (never active in production)
  if (
    process.env.NODE_ENV === "development" &&
    process.env.LOCAL_ADMIN_PREVIEW === "true"
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSession(token);

  if (!session) {
    if (isAdminApi) {
      return NextResponse.json({ error: "אין הרשאת גישה" }, { status: 401 });
    }
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
