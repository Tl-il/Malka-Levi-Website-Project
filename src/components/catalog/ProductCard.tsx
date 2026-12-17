"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Eye, Check } from "lucide-react";
import type { Product } from "@/types";
import { BRANDING_METHOD_LABELS } from "@/data/catalog";
import { ProductLightbox } from "./ProductLightbox";
import { useQuoteCart } from "@/context/QuoteCartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { items, addItem } = useQuoteCart();
  const cartItem = items.find((i) => i.productId === product.id);
  const primaryImg = product.images[0];

  const handleQuickAdd = () => {
    addItem({
      productId: product.id,
      sku: product.sku,
      slug: product.slug,
      nameHe: product.nameHe,
      imageUrl: primaryImg?.url || "",
      quantity: product.minOrderQty,
    });
  };

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-xs transition-shadow hover:shadow-md">
        <div className="relative aspect-square bg-white p-4">
          {primaryImg && (
            <Link href={`/product/${product.slug}`} className="block h-full w-full">
              <Image
                src={primaryImg.url}
                alt={primaryImg.altHe}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          )}
          <span className="absolute top-3 start-3 rounded-md bg-[#F7F4FA] px-2 py-0.5 font-mono text-xs font-bold text-[#4A1D6E]">
            {product.sku}
          </span>
        </div>

        <div className="flex flex-1 flex-col border-t border-purple-50 p-4">
          <div className="mb-2 flex items-center gap-1.5">
            {product.colors.map((color) => (
              <span
                key={color.nameHe}
                title={color.nameHe}
                className="h-3.5 w-3.5 rounded-full border border-slate-300"
                style={{ backgroundColor: color.hex }}
              />
            ))}
            {product.brandingMethods && product.brandingMethods.length > 0 && (
              <span className="ms-auto text-xs font-medium text-slate-700">
                {BRANDING_METHOD_LABELS[product.brandingMethods[0]] ?? product.brandingMethods[0]}
              </span>
            )}
          </div>

          <h2 className="flex-1 text-base font-bold leading-snug text-[#171321]">
            <Link href={`/product/${product.slug}`} className="hover:text-[#4A1D6E]">
              {product.nameHe}
            </Link>
          </h2>

          <div className="mt-4 flex items-center gap-2">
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
