"use client";

import Link from "next/link";
import { Phone, MessageCircle, ShoppingBag } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export function MobileBottomBar() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <div
      role="navigation"
      aria-label="פעולות מהירות בנייד"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-purple-200 bg-white/95 backdrop-blur shadow-[0_-4px_16px_rgba(23,19,33,0.08)] md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-purple-100">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-2 py-1.5 text-xs font-bold text-[#4A1D6E] active:bg-[#F7F4FA]"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span>התקשר</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-2 py-1.5 text-xs font-bold text-[#168A43] active:bg-emerald-50"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>וואטסאפ</span>
        </a>

        <Link
          href="/quote"
          className="flex min-h-[54px] flex-col items-center justify-center gap-0.5 bg-[#4A1D6E] px-2 py-1.5 text-xs font-bold text-white active:bg-[#351252]"
        >
          <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          <span>סל הצעה</span>
        </Link>
      </div>
    </div>
  );
}
