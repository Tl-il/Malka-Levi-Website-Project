"use client";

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
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const NAV_ITEMS = [
  { href: "/admin", label: "לוח בקרה", icon: LayoutDashboard },
  { href: "/admin/products", label: "ניהול מוצרים", icon: Package },
  { href: "/admin/products/import", label: "ייבוא קטלוג (CSV)", icon: Upload },
  { href: "/admin/categories", label: "קטגוריות ו-SEO", icon: FolderTree },
  { href: "/admin/leads", label: "פניות ולידים", icon: Inbox },
  { href: "/admin/settings", label: "הגדרות אתר", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/admin";
  const router = useRouter();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const isLocalPreview = !process.env.NEXT_PUBLIC_SUPABASE_URL;

  return (
    <div className="min-h-screen bg-[#F7F4FA]">
      {isLocalPreview && (
        <div
          role="status"
          className="bg-amber-500 px-4 py-2 text-center text-xs font-extrabold text-[#171321]"
        >
          מצב תצוגה מקומי (ללא Supabase) - לא פעיל בפרודקשן
        </div>
      )}
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="rounded-2xl border border-purple-100 bg-white p-4 shadow-xs">
            <div className="mb-4 border-b border-purple-100 pb-3">
              <p className="text-sm font-extrabold text-[#4A1D6E]">ניהול אתר מלכה לוי</p>
              <p className="text-xs text-slate-500">מערכת CMS ו-Mini-CRM</p>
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
