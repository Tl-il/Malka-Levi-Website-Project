"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, ShoppingBag, MessageCircle, Maximize2, Check } from "lucide-react";
import type { BrandingMethod, Product } from "@/types";
import { BRANDING_METHOD_LABELS, getProductImageForColor } from "@/data/catalog";
import { SITE_CONFIG } from "@/data/site-config";
import { ProductLightbox } from "./ProductLightbox";
import { ProductCard } from "./ProductCard";
import { useQuoteCart } from "@/context/QuoteCartContext";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

function renderLeadTimeBidi(text: string) {
  const parts = text.split(/(\d+\s*-\s*\d+)/g);
  return parts.map((part, i) =>
    /^\d+\s*-\s*\d+$/.test(part) ? (
      <span key={i} dir="ltr" className="inline-block">
        {part.replace(/\s+/g, "")}
      </span>
    ) : (
      part
    )
  );
}

export function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.nameHe || "");
  const [selectedImageUrl, setSelectedImageUrl] = useState<string>(
    () => getProductImageForColor(product, product.colors[0]?.nameHe || "").url
  );
  const [selectedMethod, setSelectedMethod] = useState<BrandingMethod | "">(
    product.brandingMethods[0] || ""
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { items, addItem } = useQuoteCart();
  const cartItem = items.find((i) => i.productId === product.id);

  const activeImage =
    product.images.find((img) => img.url === selectedImageUrl) ||
    getProductImageForColor(product, selectedColor);

  const handleSelectColor = (colorNameHe: string) => {
    setSelectedColor(colorNameHe);
    const colorImg = getProductImageForColor(product, colorNameHe);
    setSelectedImageUrl(colorImg.url);
  };

  const handleSelectThumbnail = (url: string) => {
    setSelectedImageUrl(url);
    if (product.colorImages) {
      const matchedColor = Object.entries(product.colorImages).find(
        ([, imgUrl]) => imgUrl === url
      )?.[0];
      if (matchedColor) {
        setSelectedColor(matchedColor);
      }
    }
  };
  const whatsappText = `שלום מלכה לוי, אשמח להצעת מחיר עבור: ${product.nameHe}${
    selectedColor ? `, צבע: ${selectedColor}` : ""
  }${selectedMethod ? `, שיטת מיתוג: ${BRANDING_METHOD_LABELS[selectedMethod]}` : ""}.`;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    whatsappText
  )}`;

  const handleAddToQuote = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      nameHe: product.nameHe,
      imageUrl: activeImage.url,
      quantity,
      selectedColorHe: selectedColor || undefined,
      brandingMethod: selectedMethod || undefined,
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid gap-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-8">
        {/* Studio Gallery */}
        <div className="lg:col-span-5">
          <div className="relative aspect-square overflow-hidden rounded-xl border border-purple-100 bg-[#FAFAFC] p-6">
            {activeImage.url && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`הגדלת תמונה: ${activeImage.altHe}`}
                className="block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={activeImage.url}
                  alt={activeImage.altHe}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain p-4 mix-blend-multiply"
                />
              </button>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="הגדלת תמונת מוצר"
              className="absolute bottom-3 start-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-purple-200 bg-white/90 text-[#4A1D6E] shadow-xs hover:bg-white"
            >
              <Maximize2 className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {product.images.length >= 2 && (
            <div
              className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5"
              role="group"
              aria-label="תמונות נוספות של המוצר"
            >
              {product.images.map((img) => {
                const isActive = activeImage.url === img.url;
                return (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => handleSelectThumbnail(img.url)}
                    aria-label={img.altHe}
                    aria-pressed={isActive}
                    className={`relative aspect-square overflow-hidden rounded-lg border bg-[#FAFAFC] p-1 transition-all ${
                      isActive
                        ? "border-[#4A1D6E] ring-2 ring-[#4A1D6E] ring-offset-1"
                        : "border-purple-100 hover:border-purple-300"
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={img.altHe}
                      fill
                      sizes="96px"
                      className="object-contain p-1 mix-blend-multiply"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Product Info & Quote Controls */}
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              אספקה:{" "}
              {renderLeadTimeBidi(
                product.leadTimeDaysHe || "5-10 ימי עסקים בהתאם למוצר ולשיטת המיתוג"
              )}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold text-[#171321] sm:text-3xl">
            {product.nameHe}
          </h1>

          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {product.descriptionHe}
          </p>

          {/* Colors */}
          {product.colors.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-bold text-[#171321]">
                צבע נבחר: <span className="text-[#4A1D6E]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.nameHe}
                    type="button"
                    onClick={() => handleSelectColor(c.nameHe)}
                    aria-label={c.nameHe}
                    aria-pressed={selectedColor === c.nameHe}
                    className={`flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 text-xs font-medium ${
                      selectedColor === c.nameHe
                        ? "border-[#4A1D6E] bg-[#F7F4FA] font-bold text-[#4A1D6E]"
                        : "border-purple-200 bg-white text-slate-700"
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-slate-300"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.nameHe}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Branding Method */}
          {product.brandingMethods.length > 0 && (
            <div>
              <label
                htmlFor="branding-method-select"
                className="mb-1.5 block text-xs font-bold text-[#171321]"
              >
                שיטת מיתוג מועדפת
              </label>
              <select
                id="branding-method-select"
                value={selectedMethod}
                onChange={(e) => setSelectedMethod(e.target.value as BrandingMethod)}
                className="h-11 w-full max-w-xs rounded-lg border border-purple-200 bg-white pr-3 pl-9 text-sm"
              >
                {product.brandingMethods.map((m) => (
                  <option key={m} value={m}>
                    {BRANDING_METHOD_LABELS[m] || m}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Quantity Stepper */}
          <div>
            <p className="mb-1.5 text-xs font-bold text-[#171321]">
              כמות להצעת מחיר
            </p>
            <div className="inline-flex items-center rounded-lg border border-purple-200 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="הפחתת כמות"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#4A1D6E] hover:bg-[#F7F4FA]"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.floor(Number(e.target.value)) || 1))}
                aria-label="כמות"
                className="h-11 w-20 border-x border-purple-100 text-center text-sm font-bold text-[#171321] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="הגדלת כמות"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#4A1D6E] hover:bg-[#F7F4FA]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Dual CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            {cartItem ? (
              <Link
                href="/quote"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#168A43] px-6 text-sm font-bold text-white transition-colors hover:bg-[#127337]"
              >
                <Check className="h-5 w-5" aria-hidden="true" />
                <span>בסל ההצעה ({cartItem.quantity} יח׳) - לצפייה בסל</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleAddToQuote}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-6 text-sm font-bold text-white transition-colors hover:bg-[#351252]"
              >
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                <span>+ הוסף לסל הצעת מחיר</span>
              </button>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#168A43] bg-white px-5 text-sm font-bold text-[#168A43] hover:bg-emerald-50"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>בקש הצעה בוואטסאפ</span>
            </a>
          </div>

          {/* Specifications Table */}
          {Object.keys(product.specs).length > 0 && (
            <div className="border-t border-purple-100 pt-4">
              <h2 className="mb-2 text-sm font-bold text-[#171321]">מפרט טכני</h2>
              <dl className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-[#F7F4FA] px-3 py-2">
                    <dt className="font-bold text-[#4A1D6E]">{k}</dt>
                    <dd className="text-slate-700">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#171321]">מוצרים נוספים שעשויים לעניין אתכם</h2>
            <Link
              href={`/catalog/${product.categorySlug}`}
              className="text-sm font-bold text-[#4A1D6E] hover:underline"
            >
              לכל הקטגוריה ←
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <ProductLightbox
        product={product}
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
      />
    </div>
  );
}
