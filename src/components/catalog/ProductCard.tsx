"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Eye, Check } from "lucide-react";
import type { Product } from "@/types";
import { ProductLightbox } from "./ProductLightbox";
import { useQuoteCart } from "@/context/QuoteCartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useQuoteCart();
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
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-xs transition-shadow hover:shadow-md">
        <div className="relative aspect-square bg-white p-4">
          {primaryImg && (
            <Image
              src={primaryImg.url}
              alt={primaryImg.altHe}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
            />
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
            <span className="ms-auto text-xs font-medium text-slate-500">
              מינימום {product.minOrderQty} יח׳
            </span>
          </div>

          <h2 className="text-base font-bold leading-snug text-[#171321]">
            <Link href={`/product/${product.slug}`} className="hover:text-[#4A1D6E]">
              {product.nameHe}
            </Link>
          </h2>

          <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
            {product.shortDescriptionHe}
          </p>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors ${
                added
                  ? "bg-[#168A43] text-white"
                  : "bg-[#4A1D6E] text-white hover:bg-[#351252]"
              }`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>נוסף להצעה</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>הוסף להצעה</span>
                </>
              )}
            </button>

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
