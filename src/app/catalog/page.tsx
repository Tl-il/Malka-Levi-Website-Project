import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getMergedStorefrontProducts } from "@/lib/admin-db";

export const dynamic = "force-dynamic";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export const metadata: Metadata = {
  title: "קטלוג מוצרי פרסום ומתנות ממותגות",
  description:
    "קטלוג מוצרי הפרסום המלא של מלכה לוי: בקבוקים, טקסטיל, תיקים, צידניות, אביזרי משרד, מוצרי USB ומתנות חג לעסקים.",
  alternates: {
    canonical: "/catalog",
  },
  openGraph: {
    url: "/catalog",
    images: [
      {
        url: "/images/brand/hero-office.webp",
        width: 1200,
        height: 630,
        alt: "קטלוג מוצרי פרסום ומתנות ממותגות - מלכה לוי",
      },
    ],
  },
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; audience?: string }>;
}) {
  const params = await searchParams;
  const products = await getMergedStorefrontProducts();

  return (
    <div className="bg-[#FAFAFC] py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <nav aria-label="פירורי לחם" className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#4A1D6E]">
            דף הבית
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-bold text-[#4A1D6E]">קטלוג מוצרים</span>
        </nav>

        <header className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
          <h1 className="text-2xl font-extrabold text-[#171321] sm:text-3xl">
            קטלוג מוצרי פרסום ומתנות ממותגות
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            חפשו לפי שם מוצר או מק״ט, סננו לפי שיטת מיתוג או קהל יעד, והוסיפו מוצרים לסל הצעת המחיר.
          </p>
        </header>

        <CatalogExplorer
          products={products}
          initialQuery={params.q || ""}
          initialAudience={params.audience || "all"}
        />
      </div>
    </div>
  );
}
