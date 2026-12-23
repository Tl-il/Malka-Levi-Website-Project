"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Eye, ArrowLeft, Check } from "lucide-react";
import { PRODUCTS, getProductImageForColor } from "@/data/catalog";
import { useQuoteCart } from "@/context/QuoteCartContext";
import type { Product } from "@/types";

const AUDIENCE_PILLS = [
  "הכל",
  "עובדים ורווחה",
  "לקוחות וחגים",
  "כנסים ותערוכות",
  "צוותי שטח ועבודה",
] as const;

function matchesAudience(product: Product, audience: string): boolean {
  if (audience === "הכל") return Boolean(product.isFeatured);
  const tags = product.audienceTags || [];
  if (tags.includes(audience)) return true;

  // Smart fallback mapping based on existing tags & category
  if (audience === "כנסים ותערוכות") {
    return (
      tags.includes("כנסים ואירועים") ||
      ["office-accessories", "bags-luggage", "keychains"].includes(product.categorySlug)
    );
  }
  if (audience === "צוותי שטח ועבודה") {
    return (
      tags.includes("ימי גיבוש ונופש") ||
      tags.includes("ספורט ואירועים") ||
      ["textile-workwear", "coolers", "bottles-mugs"].includes(product.categorySlug)
    );
  }
  return false;
}

const MAX_VISIBLE_SWATCHES = 5;

export function AudienceMatcherSection({ products }: { products?: Product[] }) {
  const sourceProducts = (products && products.length > 0 ? products : PRODUCTS).filter(
    (p) => p.isActive
  );
  const [selectedAudience, setSelectedAudience] = useState<string>("הכל");
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const { items, addItem } = useQuoteCart();

  // Hide any tab that has 0 matching products so an empty grid can never appear
  const availablePills = AUDIENCE_PILLS.filter(
    (pill) => sourceProducts.some((p) => matchesAudience(p, pill))
  );

  const activeAudience = availablePills.includes(selectedAudience as (typeof AUDIENCE_PILLS)[number])
    ? selectedAudience
    : availablePills[0] || "הכל";

  const visibleProducts = sourceProducts
    .filter((p) => matchesAudience(p, activeAudience))
    .slice(0, 8);

  const handleQuickAdd = (product: Product) => {
    addItem({
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      nameHe: product.nameHe,
      imageUrl: product.images[0]?.url || "",
      quantity: 1,
    });
  };

  if (visibleProducts.length === 0) return null;

  return (
    <section
      data-sc-section
      className="bg-purple-50/35 py-10 lg:py-14 border-y border-purple-100"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 sc-reveal">
        {/* Unified Heading + Audience Filter Pills */}
        <div className="mb-7 flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div className="text-start">
              <h2 className="text-2xl font-extrabold text-[var(--sc-ink)] sm:text-3xl">
                מוצרים מומלצים לפי קהל יעד
              </h2>
              <p className="mt-1 text-sm text-[var(--sc-ink-soft)] max-w-[56ch]">
                בחירת הלקוחות העסקיים שלנו, זמינים למיתוג מהיר באישור גרפי מלא
              </p>
            </div>
            <Link
              href={
                activeAudience === "הכל"
                  ? "/catalog"
                  : `/catalog?audience=${encodeURIComponent(activeAudience)}`
              }
              className="hidden items-center gap-1.5 text-sm font-bold text-[#4A1D6E] hover:underline sm:inline-flex shrink-0"
            >
              <span>לכל הקטלוג</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="סינון לפי קהל יעד">
            {availablePills.map((pill) => {
              const isActive = activeAudience === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setSelectedAudience(pill)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 ${
                    isActive
                      ? "bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] shadow-sm"
                      : "border border-[#D8CFE4] bg-white text-[var(--sc-ink)] hover:bg-[#F7F4FA]"
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => {
            const selectedColor = selectedColors[product.id] || "";
            const displayImg = getProductImageForColor(product, selectedColor);
            const cartItem = items.find((i) => i.productId === product.id);
            const visibleSwatches = product.colors.slice(0, MAX_VISIBLE_SWATCHES);
            const extraSwatches = Math.max(0, product.colors.length - MAX_VISIBLE_SWATCHES);
            return (
              <article
                key={product.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-square bg-white p-4">
                  <Link href={`/product/${product.slug}`} className="block h-full w-full">
                    <Image
                      src={displayImg.url}
                      alt={displayImg.altHe}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-3 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                </div>

                <div className="flex flex-1 flex-col border-t border-purple-50 p-4">
                  {/* Single-row color swatches */}
                  <div className="mb-2 flex h-5 items-center gap-1.5 overflow-hidden">
                    {visibleSwatches.map((color) => {
                      const isSelected = selectedColor === color.nameHe;
                      return (
                        <button
                          key={color.nameHe}
                          type="button"
                          onClick={() =>
                            setSelectedColors((prev) => ({
                              ...prev,
                              [product.id]: isSelected ? "" : color.nameHe,
                            }))
                          }
                          title={color.nameHe}
                          aria-label={`בחירת צבע ${color.nameHe}`}
                          aria-pressed={isSelected}
                          className={`h-4 w-4 shrink-0 rounded-full border transition-transform ${
                            isSelected
                              ? "scale-110 border-[#4A1D6E] ring-2 ring-[#4A1D6E] ring-offset-1"
                              : "border-slate-300 hover:scale-110"
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                      );
                    })}
                    {extraSwatches > 0 && (
                      <span className="shrink-0 text-[11px] font-semibold text-slate-500">
                        +{extraSwatches}
                      </span>
                    )}
                    <Link
                      href={`/product/${product.slug}`}
                      className="ms-auto shrink-0 whitespace-nowrap text-xs font-medium text-[#4A1D6E] hover:underline"
                    >
                      לפרטים ←
                    </Link>
                  </div>

                  <h3 className="flex-1 text-base font-bold leading-snug text-[#171321]">
                    <Link href={`/product/${product.slug}`} className="hover:text-[#4A1D6E]">
                      {product.nameHe}
                    </Link>
                  </h3>

                  <div className="mt-auto flex items-center gap-2 pt-4">
                    {cartItem ? (
                      <Link
                        href="/quote"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#168A43] px-3 text-xs font-bold text-white transition-colors hover:bg-[#127337]"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>בסל ההצעה ({cartItem.quantity} יח׳)</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#4A1D6E] px-3 text-xs font-bold text-white transition-colors hover:bg-[#351252]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>הוסף להצעה</span>
                      </button>
                    )}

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
