import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { LEGACY_CATEGORIES } from "@/data/site-config";
import { getCategoryBySlug, getProductsByCategory } from "@/data/catalog";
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

  return {
    title: cat.h1He,
    description: `${cat.h1He} באיכות גבוהה עם מיתוג לוגו לעסקים וארגונים מבית מלכה לוי מוצרי פרסום.`,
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

  const products = getProductsByCategory(cat.slug);
  const faqs = [
    {
      question: `מהי כמות המינימום להזמנת ${cat.nameHe} עם מיתוג?`,
      answer:
        "כמות המינימום משתנה לפי דגם ושיטת המיתוג, ובדרך כלל מתחילה מ-25 עד 50 יחידות. ניתן להתייעץ איתנו להזמנות מיוחדות.",
    },
    {
      question: "האם מקבלים הדמיה גרפית לפני הייצור?",
      answer:
        "בהחלט. לפני כל ייצור אנו שולחים סקיצה גרפית לאישורכם הסופי על גבי המוצר שנבחר.",
    },
    {
      question: "מהו זמן האספקה הממוצע?",
      answer:
        "זמן האספקה הסטנדרטי הוא 7–10 ימי עסקים מרגע אישור הגרפיקה, עם אפשרות לאספקה מהירה במקרים דחופים.",
    },
  ];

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
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            מבחר {cat.nameHe} איכותיים למיתוג עסקי, כנסים ומתנות לעובדים ולקוחות — כולל אישור גרפי לפני ייצור.
          </p>
        </header>

        <CatalogExplorer products={products} faqs={faqs} />
      </div>
    </div>
  );
}
