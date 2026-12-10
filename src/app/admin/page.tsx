"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Package, FolderTree, Inbox, ArrowLeft } from "lucide-react";

export default function AdminDashboardPage() {
  const [counts, setCounts] = useState({ products: 0, categories: 0, newLeads: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        setCounts({ products: 178, categories: 8, newLeads: 3 });
        setLoading(false);
        return;
      }
      try {
        const supabase = createClient();
        const [prodRes, catRes, leadRes] = await Promise.all([
          supabase.from("products").select("id", { count: "exact", head: true }),
          supabase.from("categories").select("id", { count: "exact", head: true }),
          supabase
            .from("leads")
            .select("id", { count: "exact", head: true })
            .eq("status", "new"),
        ]);

        setCounts({
          products: prodRes.count ?? 0,
          categories: catRes.count ?? 0,
          newLeads: leadRes.count ?? 0,
        });
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const cards = [
    {
      title: "מוצרים בקטלוג",
      value: loading ? "..." : counts.products,
      href: "/admin/products",
      icon: Package,
      action: "ניהול מוצרים",
    },
    {
      title: "קטגוריות ראשיות",
      value: loading ? "..." : counts.categories,
      href: "/admin/categories",
      icon: FolderTree,
      action: "עריכת קטגוריות",
    },
    {
      title: "פניות חדשות לטיפול",
      value: loading ? "..." : counts.newLeads,
      href: "/admin/leads",
      icon: Inbox,
      action: "מעבר לפניות",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
        <h1 className="text-2xl font-bold text-[#171321]">לוח בקרה — מלכה לוי</h1>
        <p className="mt-1 text-sm text-slate-600">
          ניהול קטלוג המוצרים, ייבוא ספקים, עריכת קטגוריות ומעקב אחר פניות והצעות מחיר.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600">{card.title}</span>
                <Icon className="h-5 w-5 text-[#4A1D6E]" aria-hidden="true" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#171321]">{card.value}</p>
              <Link
                href={card.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#4A1D6E] hover:underline"
              >
                <span>{card.action}</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
