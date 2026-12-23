import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { LEGACY_CATEGORIES, SITE_CONFIG } from "@/data/site-config";
import { CATEGORY_SEO } from "@/data/category-seo";
import { getCategoryBySlug } from "@/data/catalog";
import { getMergedStorefrontProducts } from "@/lib/admin-db";

export const dynamic = "force-dynamic";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export function generateStaticParams() {
  return LEGACY_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return { title: "קטגוריה לא נמצאה" };

  const seo = CATEGORY_SEO[cat.slug];
  return {
    title: seo?.seoTitle ?? cat.h1He,
    description:
      seo?.seoDescription ??
      `${cat.h1He} באיכות גבוהה עם מיתוג לוגו לעסקים וארגונים מבית מלכה לוי מוצרי פרסום.`,
    alternates: {
      canonical: `/catalog/${cat.slug}`,
    },
    openGraph: {
      url: `/catalog/${cat.slug}`,
      images: [
        {
          url: "/images/brand/hero-office.webp",
          width: 1200,
          height: 630,
          alt: cat.h1He,
        },
      ],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const allProducts = await getMergedStorefrontProducts();
  const products = allProducts.filter((p) => p.categorySlug === cat.slug);
  const seo = CATEGORY_SEO[cat.slug];
  const faqs = seo?.faqs ?? [];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "דף הבית",
        item: `${SITE_CONFIG.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "קטלוג",
        item: `${SITE_CONFIG.domain}/catalog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cat.nameHe,
        item: `${SITE_CONFIG.domain}/catalog/${cat.slug}`,
      },
    ],
  };

  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="bg-[#FAFAFC] py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <nav aria-label="פירורי לחם" className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#4A1D6E]">
            דף הבית
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/catalog" className="hover:text-[#4A1D6E]">
            קטלוג
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-bold text-[#4A1D6E]">{cat.nameHe}</span>
        </nav>

        <header className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
          <h1 className="text-2xl font-extrabold text-[#171321] sm:text-3xl">
            {cat.h1He}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            {seo?.introParagraph ??
              `מבחר ${cat.nameHe} איכותיים למיתוג עסקי, כנסים ומתנות לעובדים ולקוחות, כולל אישור גרפי לפני ייצור.`}
          </p>
        </header>

        <CatalogExplorer products={products} faqs={faqs} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
    </div>
  );
}
