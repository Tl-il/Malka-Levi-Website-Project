"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Upload,
  FolderTree,
  Inbox,
  Settings,
  LogOut,
  ExternalLink,
  Megaphone,
  FileText,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "לוח בקרה", icon: LayoutDashboard },
  { href: "/admin/products", label: "מוצרים", icon: Package },
  { href: "/admin/products/import", label: "ייבוא CSV", icon: Upload },
  { href: "/admin/categories", label: "קטגוריות", icon: FolderTree },
  { href: "/admin/branding", label: "שיטות מיתוג", icon: Megaphone },
  { href: "/admin/kits", label: "מארזים", icon: Package },
  { href: "/admin/pages", label: "עמודים", icon: FileText },
  { href: "/admin/menus", label: "תפריטים", icon: FolderTree },
  { href: "/admin/promotions", label: "באנרים וקופונים", icon: Megaphone },
  { href: "/admin/campaigns", label: "קמפיינים", icon: Megaphone },
  { href: "/admin/blog", label: "מאמרים", icon: FileText },
  { href: "/admin/trust", label: "שאלות נפוצות", icon: FileText },
  { href: "/admin/leads", label: "לידים ופניות", icon: Inbox },
  { href: "/admin/proposals", label: "הצעות פרטיות", icon: Inbox },
  { href: "/admin/searches", label: "חיפושים ריקים", icon: Inbox },
  { href: "/admin/media", label: "ספריית מדיה", icon: Upload },
  { href: "/admin/seo", label: "SEO והפניות", icon: Settings },
  { href: "/admin/settings", label: "הגדרות אתר", icon: Settings },
  { href: "/admin/themes", label: "מצבים עונתיים", icon: Settings },
  { href: "/admin/audit", label: "יומן שינויים", icon: FileText },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/admin";
  const router = useRouter();
  const [neonStatus, setNeonStatus] = useState<"loading" | "connected" | "error">("loading");

  useEffect(() => {
    if (pathname === "/admin/login") return;
    fetch("/api/admin/status", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { connected?: boolean }) => {
        setNeonStatus(data.connected ? "connected" : "error");
      })
      .catch(() => setNeonStatus("error"));
  }, [pathname]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#F7F4FA]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="rounded-2xl border border-purple-100 bg-white p-4 shadow-xs">
            <div className="mb-4 border-b border-purple-100 pb-3">
              <p className="text-sm font-extrabold text-[#4A1D6E]">ניהול אתר מלכה לוי</p>
              <p className="text-xs text-slate-500">מערכת CMS ו-Mini-CRM</p>
              {neonStatus === "connected" && (
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  מחובר ל-Neon
                </span>
              )}
              {neonStatus === "error" && (
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-700">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  שגיאת חיבור ל-Neon
                </span>
              )}
            </div>

            <nav aria-label="תפריט ניהול" className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#4A1D6E] font-bold text-white"
                        : "text-[#171321] hover:bg-[#F7F4FA]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 space-y-2 border-t border-purple-100 pt-4">
              <Link
                href="/"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-purple-200 px-3 text-xs font-semibold text-[#4A1D6E] hover:bg-[#F7F4FA]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>צפייה באתר</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>התנתקות</span>
              </button>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
