import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { CATEGORY_CARDS } from "@/data/featured-catalog";

export function CategoriesGrid() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#171321] sm:text-3xl">
              המוצרים שלנו
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              כל 8 קטגוריות המיתוג המובילות לעסקים, מוסדות ואירועים
            </p>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4A1D6E] hover:underline"
          >
            <span>קטלוג מלא</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.slug}
              href={`/catalog/${cat.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7A49A5] hover:shadow-md"
            >
              <div className="relative aspect-[4/3] bg-[#FAFAFC] p-4">
                <Image
                  src={cat.imageUrl}
                  alt={cat.altHe}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t border-purple-50 px-4 py-3.5">
                <div>
                  <h3 className="text-sm font-bold text-[#171321] group-hover:text-[#4A1D6E] sm:text-base">
                    {cat.nameHe}
                  </h3>
                  <p className="text-xs text-slate-500">{cat.count} מוצרים</p>
                </div>
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-[#7A49A5] transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
