"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Eye, ArrowLeft, Check } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { useQuoteCart } from "@/context/QuoteCartContext";
import type { Product } from "@/types";

const AUDIENCE_PILLS = [
  "הכל",
  "עובדים ורווחה",
  "לקוחות וחגים",
  "כנסים ותערוכות",
  "צוותי שטח ועבודה",
] as const;

export function AudienceMatcherSection() {
  const [selectedAudience, setSelectedAudience] = useState<string>("הכל");
  const [addedSkus, setAddedSkus] = useState<Record<string, boolean>>({});
  const { addItem } = useQuoteCart();

  const visibleProducts =
    selectedAudience === "הכל"
      ? PRODUCTS.filter((p) => p.isActive && p.isFeatured)
      : PRODUCTS.filter((p) => p.isActive && p.audienceTags.includes(selectedAudience));

  const handleQuickAdd = (product: Product) => {
    addItem({
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      nameHe: product.nameHe,
      imageUrl: product.images[0]?.url || "",
      quantity: product.minOrderQty,
    });
    setAddedSkus((prev) => ({ ...prev, [product.sku]: true }));
    setTimeout(() => {
      setAddedSkus((prev) => ({ ...prev, [product.sku]: false }));
    }, 1800);
  };

  return (
    <section
      data-sc-section
      className="bg-[var(--sc-surface)] py-14 lg:py-20 border-b border-[#EAE5F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 sc-reveal">
        {/* Asymmetric Right-Aligned 2-Click B2B Audience Matcher */}
        <div className="mb-10 flex flex-col gap-5 rounded-2xl bg-[var(--sc-canvas)] p-6 sc-card-depth lg:flex-row lg:items-center lg:justify-between">
          <div className="text-start">
            <h2 className="text-xl font-extrabold text-[var(--sc-ink)] sm:text-2xl">
              למי אתם מזמינים היום?
            </h2>
            <p className="mt-1.5 text-sm text-[var(--sc-ink-soft)] max-w-[52ch]">
              סננו את המוצרים המובילים לפי קהל היעד והתקציב של הארגון שלכם
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5" role="group" aria-label="סינון לפי קהל יעד">
            {AUDIENCE_PILLS.map((pill) => {
              const isActive = selectedAudience === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setSelectedAudience(pill)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 ${
                    isActive
                      ? "bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] shadow-sm"
                      : "border border-[#D8CFE4] bg-[var(--sc-surface)] text-[var(--sc-ink)] hover:bg-white"
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Products Strip */}
        <div className="mb-7 flex items-end justify-between gap-4">
          <div className="text-start">
            <h2 className="text-2xl font-extrabold text-[var(--sc-ink)] sm:text-3xl">
              מוצרים מובילים למיתוג
            </h2>
            <p className="mt-1.5 text-sm text-[var(--sc-ink-soft)] max-w-[56ch]">
              בחירת הלקוחות העסקיים שלנו, זמינים למיתוג מהיר באישור גרפי מלא
            </p>
          </div>
          <Link
            href={
              selectedAudience === "הכל"
                ? "/catalog"
                : `/catalog?audience=${encodeURIComponent(selectedAudience)}`
            }
            className="hidden items-center gap-1.5 text-sm font-bold text-[#4A1D6E] hover:underline sm:inline-flex"
          >
            <span>לכל הקטלוג</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => {
            const primaryImg = product.images[0];
            const isAdded = Boolean(addedSkus[product.sku]);
            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-square bg-white p-4">
                  <Image
                    src={primaryImg.url}
                    alt={primaryImg.altHe}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 start-3 rounded-md bg-[#F7F4FA] px-2 py-0.5 font-mono text-xs font-bold text-[#4A1D6E]">
                    {product.sku}
                  </span>
                </div>

                <div className="flex flex-1 flex-col border-t border-purple-50 p-4">
                  {/* Color swatches */}
                  <div className="mb-2 flex items-center gap-1.5">
                    {product.colors.map((color) => (
                      <span
                        key={color.nameHe}
                        title={color.nameHe}
                        className="h-3.5 w-3.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                    <span className="ms-auto text-xs font-medium text-slate-500">
                      מינימום {product.minOrderQty} יח׳
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-[#171321]">
                    <Link href={`/product/${product.slug}`} className="hover:text-[#4A1D6E]">
                      {product.nameHe}
                    </Link>
                  </h3>

                  <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
                    {product.shortDescriptionHe}
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors ${
                        isAdded
                          ? "bg-[#168A43] text-white"
                          : "bg-[#4A1D6E] text-white hover:bg-[#351252]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>נוסף לסל</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>הוסף להצעה</span>
                        </>
                      )}
                    </button>

                    <Link
                      href={`/product/${product.slug}`}
                      aria-label={`צפייה מהירה ב-${product.nameHe}`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA]"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
