import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { CATEGORY_CARDS } from "@/data/featured-catalog";
import { PRODUCTS } from "@/data/catalog";

export function CategoriesGrid() {
  return (
    <section
      data-sc-section
      className="bg-[var(--sc-surface)] py-14 lg:py-20 border-b border-[#EAE5F0]"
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

        {/* Asymmetric Grid: 2 large flagship categories + 6 compact categories */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-6">
          {CATEGORY_CARDS.map((cat, idx) => {
            const isFlagship = idx < 2;
            return (
              <Link
                key={cat.slug}
                href={`/catalog/${cat.slug}`}
                className={`group flex flex-col overflow-hidden rounded-2xl bg-[var(--sc-canvas)] sc-card-depth transition-transform duration-200 hover:-translate-y-1 ${
                  isFlagship ? "col-span-2 sm:col-span-1 lg:col-span-3" : "col-span-1 lg:col-span-2"
                }`}
              >
                <div
                  className={`relative bg-white p-4 ${
                    isFlagship ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={cat.imageUrl}
                    alt={cat.altHe}
                    fill
                    sizes={
                      isFlagship
                        ? "(max-width: 640px) 100vw, 50vw"
                        : "(max-width: 640px) 50vw, 33vw"
                    }
                    className="object-contain object-center p-4 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#EAE5F0] px-4 py-3.5">
                  <div className="text-start">
                    <h3
                      className={`font-bold text-[var(--sc-ink)] group-hover:text-[var(--sc-accent)] ${
                        isFlagship ? "text-base sm:text-lg" : "text-sm sm:text-base"
                      }`}
                    >
                      {cat.nameHe}
                    </h3>
                    <p className="text-xs text-[var(--sc-ink-soft)]">
                      {PRODUCTS.filter((p) => p.isActive && p.categorySlug === cat.slug).length} מוצרים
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
