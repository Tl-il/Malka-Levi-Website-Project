"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Eye, Check } from "lucide-react";
import type { Product } from "@/types";
import { BRANDING_METHOD_LABELS, getProductImageForColor } from "@/data/catalog";
import { ProductLightbox } from "./ProductLightbox";
import { useQuoteCart } from "@/context/QuoteCartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const { items, addItem } = useQuoteCart();
  const cartItem = items.find((i) => i.productId === product.id);
  const displayImg = getProductImageForColor(product, selectedColor);

  const MAX_VISIBLE_SWATCHES = 5;
  const visibleSwatches = product.colors.slice(0, MAX_VISIBLE_SWATCHES);
  const extraSwatches = Math.max(0, product.colors.length - MAX_VISIBLE_SWATCHES);

  const handleQuickAdd = () => {
    addItem({
      productId: product.id,
      sku: product.sku,
      slug: product.slug,
      nameHe: product.nameHe,
      imageUrl: displayImg.url,
      quantity: 1,
      selectedColorHe: selectedColor || undefined,
    });
  };

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-xs transition-shadow hover:shadow-md">
        <div className="relative aspect-square bg-white p-4">
          {displayImg.url && (
            <Link href={`/product/${product.slug}`} className="block h-full w-full">
              <Image
                src={displayImg.url}
                alt={displayImg.altHe}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-contain p-3 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          )}
        </div>

        <div className="flex flex-1 flex-col border-t border-purple-50 p-4">
          <div className="mb-2 flex h-5 items-center gap-1.5 overflow-hidden">
            {visibleSwatches.map((color) => {
              const isSelected = selectedColor === color.nameHe;
              return (
                <button
                  key={color.nameHe}
                  type="button"
                  onClick={() => setSelectedColor(isSelected ? "" : color.nameHe)}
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

          <h2 className="flex-1 text-base font-bold leading-snug text-[#171321]">
            <Link href={`/product/${product.slug}`} className="hover:text-[#4A1D6E]">
              {product.nameHe}
            </Link>
          </h2>

          {product.brandingMethods && product.brandingMethods.length > 0 && (
            <p className="mt-1.5 text-xs font-medium text-slate-500">
              {BRANDING_METHOD_LABELS[product.brandingMethods[0]] ?? product.brandingMethods[0]}
            </p>
          )}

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
                onClick={handleQuickAdd}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#4A1D6E] px-3 text-xs font-bold text-white transition-colors hover:bg-[#351252]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>הוסף להצעה</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`תצוגה מהירה: ${product.nameHe}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      <ProductLightbox
        product={product}
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
      />
    </>
  );
}
