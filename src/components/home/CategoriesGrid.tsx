import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { CATEGORY_CARDS } from "@/data/featured-catalog";
import { PRODUCTS } from "@/data/catalog";

export function CategoriesGrid() {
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

        {/* Uniform 4-column balanced grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {CATEGORY_CARDS.map((cat) => {
            return (
              <Link
                key={cat.slug}
                href={`/catalog/${cat.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE5F0] bg-white sc-card-depth transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] bg-white p-4">
                  <Image
                    src={cat.imageUrl}
                    alt={cat.altHe}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-contain object-center p-4 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#EAE5F0] px-4 py-3.5">
                  <div className="text-start">
                    <h3 className="text-sm font-bold text-[var(--sc-ink)] group-hover:text-[var(--sc-accent)] sm:text-base">
                      {cat.nameHe}
                    </h3>
                    <p className="text-xs text-[var(--sc-ink-soft)]">
                      {(() => {
                        const count = PRODUCTS.filter(
                          (p) => p.isActive && p.categorySlug === cat.slug
                        ).length;
                        return count === 1 ? "מוצר 1" : `${count} מוצרים`;
                      })()}
                    </p>
                  </div>
                  <ArrowLeft
                    className="h-4 w-4 shrink-0 text-[var(--sc-accent)] transition-transform duration-200 group-hover:-translate-x-1"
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
