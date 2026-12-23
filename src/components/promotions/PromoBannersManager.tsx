"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Copy, Check } from "lucide-react";
import type { PromoBannerRecord, PromoThemeVariant } from "@/lib/promotions-db";

const THEME_CLASSES: Record<PromoThemeVariant, string> = {
  purple: "bg-[#4A1D6E] text-white border-[#7A49A5]",
  gold: "bg-amber-50 text-[#171321] border-amber-400",
  dark: "bg-[#171321] text-white border-slate-700",
  light: "bg-white text-[#171321] border-purple-200",
};

function matchesTargetPage(target: string, pathname: string): boolean {
  if (!target || target === "all") return true;
  const targets = target.split(",").map((t) => t.trim()).filter(Boolean);
  if (targets.length === 0 || targets.includes("all")) return true;
  return targets.some((t) => {
    if (t === "home") return pathname === "/";
    if (t === "catalog") return pathname.startsWith("/catalog");
    if (t === "product") return pathname.startsWith("/product/");
    if (t === "quote") return pathname.startsWith("/quote");
    if (t === "blog") return pathname.startsWith("/blog");
    if (t.startsWith("category:")) {
      const slug = t.slice("category:".length);
      return pathname === `/catalog/${slug}`;
    }
    return false;
  });
}

function shouldShowByFrequency(banner: PromoBannerRecord): boolean {
  if (typeof window === "undefined") return false;
  const key = `ml_promo_${banner.id}`;
  if (banner.frequency === "always") return true;
  if (banner.frequency === "once_per_session") {
    return !sessionStorage.getItem(key);
  }
  if (banner.frequency === "once_ever") {
    return !localStorage.getItem(key);
  }
  if (banner.frequency === "every_x_days") {
    const last = Number(localStorage.getItem(key) || 0);
    if (!last) return true;
    const daysMs = (banner.frequency_value || 1) * 86400000;
    return Date.now() - last >= daysMs;
  }
  if (banner.frequency === "max_n_times") {
    const count = Number(localStorage.getItem(key) || 0);
    return count < (banner.frequency_value || 1);
  }
  return true;
}

function markBannerSeen(banner: PromoBannerRecord) {
  if (typeof window === "undefined") return;
  const key = `ml_promo_${banner.id}`;
  if (banner.frequency === "once_per_session") {
    sessionStorage.setItem(key, "1");
  } else if (banner.frequency === "once_ever") {
    localStorage.setItem(key, "1");
  } else if (banner.frequency === "every_x_days") {
    localStorage.setItem(key, String(Date.now()));
  } else if (banner.frequency === "max_n_times") {
    const count = Number(localStorage.getItem(key) || 0);
    localStorage.setItem(key, String(count + 1));
  }
}

export function PromoBannersManager() {
  const pathname = usePathname() || "/";
  const [banners, setBanners] = useState<PromoBannerRecord[]>([]);
  const [dismissed, setDismissed] = useState<Record<string, boolean>>({});
  const [popupReady, setPopupReady] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    fetch("/api/promotions/active", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { promotions?: PromoBannerRecord[] }) => {
        setBanners(data.promotions || []);
      })
      .catch(() => {});
  }, [pathname]);

  const activeForPage = banners.filter(
    (b) =>
      !dismissed[b.id] &&
      matchesTargetPage(b.target_pages, pathname) &&
      shouldShowByFrequency(b)
  );

  const topBar = activeForPage.find((b) => b.placement === "top_bar");
  const popup = activeForPage.find((b) => b.placement === "popup");
  const floatingCard = activeForPage.find((b) => b.placement === "floating_card");
  const inlineHome =
    pathname === "/" ? activeForPage.find((b) => b.placement === "inline_home") : undefined;

  useEffect(() => {
    if (!popup || popupReady[popup.id]) return;
    const delayMs = Math.max(0, (popup.delay_seconds ?? 2) * 1000);
    const timer = setTimeout(() => {
      setPopupReady((prev) => ({ ...prev, [popup.id]: true }));
      markBannerSeen(popup);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [popup, popupReady]);

  useEffect(() => {
    if (!popup || !popupReady[popup.id]) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDismissed((prev) => ({ ...prev, [popup.id]: true }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popup, popupReady]);

  if (pathname.startsWith("/admin")) return null;

  const dismiss = (b: PromoBannerRecord) => {
    markBannerSeen(b);
    setDismissed((prev) => ({ ...prev, [b.id]: true }));
  };

  const copyCode = (b: PromoBannerRecord) => {
    if (!b.coupon_code) return;
    navigator.clipboard?.writeText(b.coupon_code);
    setCopiedId(b.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <>
      {topBar && (
        <div
          role="region"
          aria-label="הודעת מבצע"
          className={`relative z-40 border-b px-4 py-2 text-center text-xs sm:text-sm ${
            THEME_CLASSES[topBar.theme_variant]
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 pe-8">
            <span className="font-extrabold">{topBar.title}</span>
            {topBar.body && <span className="opacity-90">{topBar.body}</span>}
            {topBar.coupon_code && (
              <button
                type="button"
                onClick={() => copyCode(topBar)}
                className="inline-flex items-center gap-1 rounded-md border border-current/25 bg-black/10 px-2 py-0.5 text-xs font-bold"
              >
                {copiedId === topBar.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>הועתק!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{topBar.coupon_code}</span>
                  </>
                )}
              </button>
            )}
            {topBar.cta_label && topBar.cta_url && (
              <Link
                href={topBar.cta_url}
                className="rounded-md bg-white px-2.5 py-0.5 text-xs font-bold text-[#171321] underline-offset-2 hover:underline"
              >
                {topBar.cta_label}
              </Link>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismiss(topBar)}
            aria-label="סגירת הודעת מבצע"
            className="absolute end-2 top-1/2 -translate-y-1/2 rounded-md p-1 opacity-80 hover:opacity-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {inlineHome && (
        <div className="mx-auto my-4 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`relative flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 shadow-xs ${
              THEME_CLASSES[inlineHome.theme_variant]
            }`}
          >
            <div>
              <p className="text-base font-extrabold">{inlineHome.title}</p>
              {inlineHome.body && <p className="mt-1 text-sm opacity-90">{inlineHome.body}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {inlineHome.coupon_code && (
                <button
                  type="button"
                  onClick={() => copyCode(inlineHome)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-current/25 bg-black/10 px-3 text-xs font-bold"
                >
                  {copiedId === inlineHome.id ? "הועתק!" : `העתק קוד: ${inlineHome.coupon_code}`}
                </button>
              )}
              {inlineHome.cta_label && inlineHome.cta_url && (
                <Link
                  href={inlineHome.cta_url}
                  className="inline-flex min-h-[40px] items-center rounded-xl bg-white px-4 text-xs font-bold text-[#171321]"
                >
                  {inlineHome.cta_label}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {floatingCard && (
        <div
          role="region"
          aria-label="הטבה מיוחדת"
          className={`fixed bottom-24 start-4 z-30 max-w-xs rounded-2xl border p-4 shadow-lg md:bottom-6 ${
            THEME_CLASSES[floatingCard.theme_variant]
          }`}
        >
          <button
            type="button"
            onClick={() => dismiss(floatingCard)}
            aria-label="סגירת כרטיס הטבה"
            className="absolute end-2 top-2 rounded-md p-1 opacity-75 hover:opacity-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="pe-6 text-sm font-extrabold">{floatingCard.title}</p>
          {floatingCard.body && <p className="mt-1 text-xs opacity-90">{floatingCard.body}</p>}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {floatingCard.coupon_code && (
              <button
                type="button"
                onClick={() => copyCode(floatingCard)}
                className="rounded-lg border border-current/25 bg-black/10 px-2.5 py-1 text-xs font-bold"
              >
                {copiedId === floatingCard.id ? "הועתק!" : floatingCard.coupon_code}
              </button>
            )}
            {floatingCard.cta_label && floatingCard.cta_url && (
              <Link
                href={floatingCard.cta_url}
                className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-[#171321]"
              >
                {floatingCard.cta_label}
              </Link>
            )}
          </div>
        </div>
      )}

      {popup && popupReady[popup.id] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={popup.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            className={`relative w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              THEME_CLASSES[popup.theme_variant]
            }`}
          >
            <button
              type="button"
              onClick={() => dismiss(popup)}
              aria-label="סגירת חלון הטבה"
              className="absolute end-3 top-3 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg opacity-80 hover:opacity-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <h2 className="pe-8 text-xl font-extrabold">{popup.title}</h2>
            {popup.body && <p className="mt-2 text-sm opacity-90">{popup.body}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {popup.coupon_code && (
                <button
                  type="button"
                  onClick={() => copyCode(popup)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-current/25 bg-black/10 px-4 text-sm font-bold"
                >
                  {copiedId === popup.id ? "הועתק!" : `העתק קוד: ${popup.coupon_code}`}
                </button>
              )}
              {popup.cta_label && popup.cta_url && (
                <Link
                  href={popup.cta_url}
                  onClick={() => dismiss(popup)}
                  className="inline-flex min-h-[44px] items-center rounded-xl bg-white px-5 text-sm font-bold text-[#171321]"
                >
                  {popup.cta_label}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
