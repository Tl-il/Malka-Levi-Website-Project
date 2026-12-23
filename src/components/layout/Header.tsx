"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Phone, ShoppingBag, Search, X } from "lucide-react";
import { SITE_CONFIG, LEGACY_CATEGORIES } from "@/data/site-config";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { useQuoteCart } from "@/context/QuoteCartContext";

const LOGO_URL = "/images/brand/logo-ml.png";

export function Header() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { totalItems, lastAddedAt, lastAddedProductName } = useQuoteCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [cmsNav, setCmsNav] = useState<Array<{ label_he: string; url: string }>>([]);

  useEffect(() => {
    fetch("/api/public/cms")
      .then((r) => r.json())
      .then((d: { navigation?: Array<{ location: string; label_he: string; url: string }> }) => {
        if (d.navigation) {
          setCmsNav(d.navigation.filter((n) => n.location === "header"));
        }
      })
      .catch(() => {});
  }, []);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setSearchQuery(params.get("q") || "");
  }, [pathname]);
  const [popping, setPopping] = useState(false);
  const [toastName, setToastName] = useState<string | null>(null);

  useEffect(() => {
    if (!lastAddedAt) return;
    setPopping(true);
    setToastName(lastAddedProductName || "המוצר");
    const popTimer = setTimeout(() => setPopping(false), 450);
    const toastTimer = setTimeout(() => setToastName(null), 2500);
    return () => {
      clearTimeout(popTimer);
      clearTimeout(toastTimer);
    };
  }, [lastAddedAt, lastAddedProductName]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/catalog?q=${encodeURIComponent(trimmed)}`);
      setMobileSearchOpen(false);
    } else {
      router.push("/catalog");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-purple-100 bg-white shadow-xs">
        {/* Tier 1: White utility & search bar (sticky) */}
        <div>
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          {/* Brand Logo (Uncropped official ML mark) */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 rounded-lg py-1"
            aria-label={SITE_CONFIG.businessNameHe}
          >
            <Image
              src={LOGO_URL}
              alt={SITE_CONFIG.businessNameHe}
              width={78}
              height={44}
              className="h-9 w-auto object-contain lg:h-11"
              priority
            />
            <div className="hidden sm:block">
              <span className="block text-base font-extrabold leading-tight text-[#4A1D6E]">
                {SITE_CONFIG.shortNameHe}
              </span>
              <span className="block text-xs text-slate-600">מוצרי פרסום ומיתוג</span>
            </div>
          </Link>

          {/* Desktop Search Input */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="חיפוש מוצרים ומק״טים"
            className="hidden max-w-md flex-1 lg:flex"
          >
            <div className="relative w-full">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="חיפוש מוצר, מק״ט או שיטת מיתוג..."
                aria-label="חיפוש מוצר או מק״ט"
                className="h-11 w-full rounded-lg border border-purple-200 bg-[#F7F4FA]/60 ps-4 pe-11 text-sm text-[#171321] placeholder:text-slate-500 focus:border-[#4A1D6E] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="בצע חיפוש"
                className="absolute inset-y-0 end-0 flex min-w-[44px] items-center justify-center text-[#4A1D6E] hover:text-[#351252]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* Desktop Utility Links */}
          <nav
            aria-label="קישורי שירות"
            className="hidden items-center gap-5 text-sm font-medium text-slate-700 xl:flex"
          >
            <Link href="/#branding-methods" className="hover:text-[#4A1D6E] transition-colors">
              שיטות מיתוג
            </Link>
            <Link href="/about" className="hover:text-[#4A1D6E] transition-colors">
              אודות
            </Link>
            <Link href="/blog" className="hover:text-[#4A1D6E] transition-colors">
              מאמרים
            </Link>
            <Link href="/contact" className="hover:text-[#4A1D6E] transition-colors">
              צור קשר
            </Link>
            {cmsNav.map((item) => (
              <Link key={item.url} href={item.url} className="hover:text-[#4A1D6E] transition-colors">
                {item.label_he}
              </Link>
            ))}
          </nav>

          {/* Action Buttons (Mobile + Desktop) */}
          <div className="flex items-center gap-2">
            {/* Mobile Search Toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-expanded={mobileSearchOpen}
              aria-label={mobileSearchOpen ? "סגירת חיפוש" : "פתיחת חיפוש"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA] lg:hidden"
            >
              {mobileSearchOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Search className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            {/* Desktop Phone */}
            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden min-h-[44px] items-center gap-2 rounded-lg border border-purple-200 px-3 py-2 text-sm font-semibold text-[#4A1D6E] hover:bg-[#F7F4FA] lg:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            {/* Quote Cart Button */}
            <Link
              href="/quote"
              aria-label="סל הצעת מחיר"
              className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg bg-[#4A1D6E] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#351252] motion-safe:transition-transform motion-safe:duration-300 lg:px-4 ${
                popping ? "motion-safe:scale-110" : "scale-100"
              }`}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden lg:inline">סל הצעה</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#7A49A5] px-1.5 text-xs font-bold text-white motion-safe:transition-transform motion-safe:duration-300 ${
                  popping ? "motion-safe:scale-125" : "scale-100"
                }`}
              >
                {totalItems}
              </span>
            </Link>

            {/* Mobile Hamburger Drawer */}
            <MobileNavDrawer currentPath={pathname} />
          </div>
        </div>

        {/* Expandable Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="border-t border-purple-100 bg-[#F7F4FA] px-4 py-2.5 lg:hidden">
            <form onSubmit={handleSearchSubmit} role="search" className="flex gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="חפש מוצר בקטלוג..."
                aria-label="חיפוש מוצר או מק״ט"
                autoFocus
                className="h-11 flex-1 rounded-lg border border-purple-200 bg-white px-3 text-sm text-[#171321] placeholder:text-slate-500 focus:border-[#4A1D6E] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#4A1D6E] px-4 text-sm font-bold text-white"
              >
                חפש
              </button>
            </form>
          </div>
        )}
      </div>
      </header>

      {toastName && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[62px] end-4 z-40 flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 shadow-lg lg:top-[78px]"
        >
          <span className="text-[#168A43]">✓ {toastName} נוסף לסל ההצעה</span>
          <Link
            href="/quote"
            className="shrink-0 font-bold text-[#4A1D6E] underline hover:text-[#351252]"
          >
            לצפייה בסל
          </Link>
        </div>
      )}

      {/* Tier 2: Desktop Category Bar (.ml-brand-bar two-tone diagonal split) */}
      <nav
        aria-label="קטגוריות מוצרים"
        className="ml-brand-bar hidden text-white lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <ul className="flex w-full items-center justify-between gap-1 text-sm font-medium">
            <li>
              <Link
                href="/catalog"
                aria-current={pathname === "/catalog" ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center px-3 py-2 transition-colors ${
                  pathname === "/catalog"
                    ? "bg-white/20 font-bold text-white underline decoration-2 underline-offset-4"
                    : "text-white/95 hover:bg-white/10 hover:text-white"
                }`}
              >
                כל הקטלוג
              </Link>
            </li>
            {LEGACY_CATEGORIES.map((cat) => {
              const href = `/catalog/${cat.slug}`;
              const isActive = pathname === href;
              return (
                <li key={cat.slug}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-[44px] items-center px-3 py-2 transition-colors ${
                      isActive
                        ? "bg-white/20 font-bold text-white underline decoration-2 underline-offset-4"
                        : "text-white/95 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {cat.nameHe}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
