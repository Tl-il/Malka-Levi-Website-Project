import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { CATEGORY_CARDS } from "@/data/featured-catalog";
import { PRODUCTS } from "@/data/catalog";

export function CategoriesGrid({
  dynamicCategories,
}: {
  dynamicCategories?: Array<{ slug: string; nameHe: string; coverImage?: string }>;
} = {}) {
  void dynamicCategories;
  return (
    <section
      data-sc-section
      className="bg-[var(--sc-surface)] py-10 lg:py-14 border-b border-[#EAE5F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 sc-reveal">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="text-start">
            <h2 className="text-2xl font-extrabold text-[var(--sc-ink)] sm:text-3xl">
              המוצרים שלנו
            </h2>
            <p className="mt-1.5 text-sm text-[var(--sc-ink-soft)] max-w-[54ch]">
              כל 8 קטגוריות המיתוג המובילות לעסקים, מוסדות ואירועים, כולל צידניות ומוצרי USB
            </p>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--sc-accent)] hover:underline shrink-0"
          >
            <span>קטלוג מלא</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Uniform 4-column compact category tiles */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {CATEGORY_CARDS.map((cat) => {
            const count = PRODUCTS.filter(
              (p) => p.isActive && p.categorySlug === cat.slug
            ).length;
            return (
              <Link
                key={cat.slug}
                href={`/catalog/${cat.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#EAE5F0] bg-white sc-card-depth transition-transform duration-200 hover:-translate-y-1"
              >
                <Image
                  src={cat.imageUrl}
                  alt={cat.altHe}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-contain object-center p-4 pb-12 transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#171321]/90 via-[#171321]/55 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-3.5 py-3 text-white">
                  <div className="text-start">
                    <h3 className="text-sm font-bold leading-tight sm:text-base">
                      {cat.nameHe}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-200">
                      {count === 1 ? "מוצר 1" : `${count} מוצרים`}
                    </p>
                  </div>
                  <ArrowLeft
                    className="h-4 w-4 shrink-0 text-white/90 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
