"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, FolderTree, Inbox, Plus, Upload, Megaphone } from "lucide-react";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    newLeads: 0,
    promotions: 0,
  });

  useEffect(() => {
    fetch("/api/admin/status", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: {
        productsCount?: number;
        categoriesCount?: number;
        newLeadsCount?: number;
        promotionsCount?: number;
      }) => {
        setStats({
          products: data.productsCount ?? 0,
          categories: data.categoriesCount ?? 0,
          newLeads: data.newLeadsCount ?? 0,
          promotions: data.promotionsCount ?? 0,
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
            סקירה כללית של הקטלוג, הבאנרים והפניות הנכנסות (מחובר ל-Neon)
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
          <p className="mt-1 text-sm text-slate-600">מוצרים ב-Neon</p>
        </Link>

        <Link
          href="/admin/categories"
          className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
        >
          <FolderTree className="mb-3 h-7 w-7 text-[#4A1D6E]" aria-hidden="true" />
          <p className="text-3xl font-extrabold text-[#171321]">{stats.categories}</p>
          <p className="mt-1 text-sm text-slate-600">קטגוריות</p>
        </Link>

        <Link
          href="/admin/promotions"
          className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
        >
          <Megaphone className="mb-3 h-7 w-7 text-[#4A1D6E]" aria-hidden="true" />
          <p className="text-3xl font-extrabold text-[#171321]">{stats.promotions}</p>
          <p className="mt-1 text-sm text-slate-600">באנרים פעילים</p>
        </Link>

        <Link
          href="/admin/leads"
          className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
        >
          <Inbox className="mb-3 h-7 w-7 text-[#4A1D6E]" aria-hidden="true" />
          <p className="text-3xl font-extrabold text-[#171321]">{stats.newLeads}</p>
          <p className="mt-1 text-sm text-slate-600">פניות חדשות לטיפול</p>
        </Link>
      </div>
    </div>
  );
}
