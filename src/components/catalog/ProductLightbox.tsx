"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { X, ChevronRight, ChevronLeft, Share2, Check, MessageCircle, Mail } from "lucide-react";
import type { Product } from "@/types";
import { SITE_CONFIG } from "@/data/site-config";

interface ProductLightboxProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialIndex?: number;
}

export function ProductLightbox({
  product,
  open,
  onOpenChange,
  initialIndex = 0,
}: ProductLightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) setIndex(initialIndex);
  }, [open, initialIndex]);

  const images = product.images.length > 0 ? product.images : [];
  const current = images[index] || images[0];

  useEffect(() => {
    if (!open || images.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === "ArrowRight") {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, images.length]);

  const productUrl = `${SITE_CONFIG.domain}/product/${product.slug}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${product.nameHe} (${product.sku}) - ${productUrl}`
  )}`;
  const mailShareUrl = `mailto:?subject=${encodeURIComponent(
    `${product.nameHe} | ${SITE_CONFIG.shortNameHe}`
  )}&body=${encodeURIComponent(`צפו במוצר: ${productUrl}`)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(productUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs" />
        <Dialog.Content
          dir="rtl"
          className="fixed inset-4 z-50 m-auto flex max-h-[90vh] max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl focus:outline-none sm:inset-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-purple-100 px-5 py-3.5">
            <div>
              <Dialog.Title className="text-base font-bold text-[#171321] sm:text-lg">
                {product.nameHe}
              </Dialog.Title>
              <Dialog.Description className="font-mono text-xs font-bold text-[#4A1D6E]">
                מק״ט: {product.sku}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="סגירת תצוגה מוגדלת"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600 hover:bg-[#F7F4FA] hover:text-[#4A1D6E]"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Image Stage */}
          <div className="relative flex-1 bg-[#FAFAFC] p-6">
            {current && (
              <div className="relative h-[48vh] w-full">
                <Image
                  src={current.url}
                  alt={current.altHe}
                  fill
                  sizes="(max-width: 768px) 95vw, 700px"
                  className="object-contain"
                />
              </div>
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev - 1 + images.length) % images.length)}
                  aria-label="תמונה קודמת"
                  className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/90 text-[#4A1D6E] shadow-md hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev + 1) % images.length)}
                  aria-label="תמונה הבאה"
                  className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/90 text-[#4A1D6E] shadow-md hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Footer: Localized Hebrew Share Options */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-purple-100 bg-white px-5 py-3.5">
            <span className="text-xs font-medium text-slate-600">
              שיתוף מוצר:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#168A43] px-3 text-xs font-bold text-white hover:bg-[#127337]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>וואטסאפ</span>
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-purple-200 px-3 text-xs font-bold text-[#4A1D6E] hover:bg-[#F7F4FA]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>הקישור הועתק</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>העתקת קישור</span>
                  </>
                )}
              </button>
              <a
                href={mailShareUrl}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-purple-200 px-3 text-xs font-bold text-[#4A1D6E] hover:bg-[#F7F4FA]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>מייל</span>
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
