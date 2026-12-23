"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, Inbox, Plus, Upload, Megaphone, FileText } from "lucide-react";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    products: 0,
    neonManaged: 0,
    hidden: 0,
    newLeads: 0,
    promotions: 0,
    scheduledPromotions: 0,
    publishedPosts: 0,
  });

  useEffect(() => {
    fetch("/api/admin/status", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: {
        productsCount?: number;
        neonManagedCount?: number;
        hiddenCount?: number;
        newLeadsCount?: number;
        promotionsCount?: number;
        scheduledPromotionsCount?: number;
        publishedPostsCount?: number;
      }) => {
        setStats({
          products: data.productsCount ?? 0,
          neonManaged: data.neonManagedCount ?? 0,
          hidden: data.hiddenCount ?? 0,
          newLeads: data.newLeadsCount ?? 0,
          promotions: data.promotionsCount ?? 0,
          scheduledPromotions: data.scheduledPromotionsCount ?? 0,
          publishedPosts: data.publishedPostsCount ?? 0,
        });
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#171321]">לוח בקרה</h1>
          <p className="text-sm text-slate-600">
            סקירה כללית של הקטלוג, הבאנרים, הבלוג והפניות הנכנסות (מחובר ל-Neon)
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/promotions"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 text-sm font-bold text-[#4A1D6E] hover:bg-[#F7F4FA]"
          >
            <Megaphone className="h-4 w-4" aria-hidden="true" />
            <span>באנר / קופון חדש</span>
          </Link>
          <Link
            href="/admin/products"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>הוספת מוצר</span>
          </Link>
          <Link
            href="/admin/products/import"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 text-sm font-bold text-[#4A1D6E] hover:bg-[#F7F4FA]"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>ייבוא CSV</span>
          </Link>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/admin/products"
          className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
        >
          <Package className="mb-3 h-7 w-7 text-[#4A1D6E]" aria-hidden="true" />
          <p className="text-3xl font-extrabold text-[#171321]">{stats.products}</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">מוצרים פעילים באתר</p>
          <p className="mt-1 text-xs text-slate-500">
            {stats.neonManaged} ב-Neon | {stats.hidden} מוסתרים
          </p>
        </Link>

        <Link
          href="/admin/leads"
          className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
        >
          <Inbox className="mb-3 h-7 w-7 text-[#4A1D6E]" aria-hidden="true" />
          <p className="text-3xl font-extrabold text-[#171321]">{stats.newLeads}</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">פניות חדשות לטיפול</p>
        </Link>

        <Link
          href="/admin/promotions"
          className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
        >
          <Megaphone className="mb-3 h-7 w-7 text-[#4A1D6E]" aria-hidden="true" />
          <p className="text-3xl font-extrabold text-[#171321]">{stats.promotions}</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">באנרים פעילים</p>
          <p className="mt-1 text-xs text-slate-500">
            {stats.scheduledPromotions} מתוזמנים לעתיד
          </p>
        </Link>

        <Link
          href="/admin/blog"
          className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
        >
          <FileText className="mb-3 h-7 w-7 text-[#4A1D6E]" aria-hidden="true" />
          <p className="text-3xl font-extrabold text-[#171321]">{stats.publishedPosts}</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">מאמרים מפורסמים</p>
        </Link>
      </div>
    </div>
  );
}
