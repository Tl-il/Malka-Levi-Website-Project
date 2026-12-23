"use client";

import { useEffect, useMemo, useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import Fuse from "fuse.js";
import { Search, ChevronDown } from "lucide-react";
import type { BrandingMethod, Product } from "@/types";
import { BRANDING_METHOD_LABELS } from "@/data/catalog";
import { ProductCard } from "./ProductCard";

interface CatalogExplorerProps {
  products: Product[];
  initialQuery?: string;
  initialAudience?: string;
  faqs?: Array<{ question: string; answer: string }>;
}

const PAGE_SIZE = 24;

export function CatalogExplorer({
  products,
  initialQuery = "",
  initialAudience = "all",
  faqs = [],
}: CatalogExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [brandingFilter, setBrandingFilter] = useState<string>("all");
  const [audienceFilter, setAudienceFilter] = useState<string>(initialAudience);
  const [sortBy, setSortBy] = useState<"default" | "name_asc" | "min_qty">("default");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const fuse = useMemo(
    () =>
      new Fuse(products, {
        keys: ["nameHe", "sku", "shortDescriptionHe"],
        threshold: 0.35,
        ignoreLocation: true,
      }),
    [products]
  );

  const filtered = useMemo(() => {
    const trimmed = query.trim();
    let list: Product[];

    if (trimmed) {
      const isAsciiSkuQuery = /^[A-Za-z0-9-]+$/.test(trimmed);
      if (isAsciiSkuQuery) {
        const normQ = trimmed.replace(/-/g, "").toLowerCase();
        const exactMatches = products.filter(
          (p) => p.sku.replace(/-/g, "").toLowerCase() === normQ
        );
        if (exactMatches.length > 0) {
          list = exactMatches;
        } else {
          const partialMatches = products.filter((p) =>
            p.sku.replace(/-/g, "").toLowerCase().includes(normQ)
          );
          list = partialMatches.length > 0 ? partialMatches : fuse.search(trimmed).map((r) => r.item);
        }
      } else {
        list = fuse.search(trimmed).map((r) => r.item);
      }
    } else {
      list = products;
    }

    if (brandingFilter !== "all") {
      list = list.filter((p) =>
        p.brandingMethods.includes(brandingFilter as BrandingMethod)
      );
    }

    if (audienceFilter !== "all") {
      list = list.filter((p) => p.audienceTags.includes(audienceFilter));
    }

    if (sortBy === "name_asc") {
      list = [...list].sort((a, b) => a.nameHe.localeCompare(b.nameHe, "he"));
    } else if (sortBy === "min_qty") {
      list = [...list].sort((a, b) => a.minOrderQty - b.minOrderQty);
    }

    return list;
  }, [fuse, products, query, brandingFilter, audienceFilter, sortBy]);

  const visibleProducts = filtered.slice(0, visibleCount);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2 || filtered.length > 0) return;
    const timer = setTimeout(() => {
      fetch("/api/search-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, results_count: 0 }),
      }).catch(() => {});
    }, 600);
    return () => clearTimeout(timer);
  }, [query, filtered.length]);

  return (
    <div className="space-y-8">
      {/* Filter & Instant Search Bar (non-sticky so header search remains the sole sticky bar) */}
      <div className="rounded-2xl border border-purple-100 bg-white p-4 shadow-xs">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <label htmlFor="catalog-search" className="sr-only">
              חיפוש בקטלוג לפי שם מוצר או מק״ט
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="חיפוש מיידי לפי שם מוצר..."
              aria-label="חיפוש בקטלוג"
              className="h-11 w-full rounded-lg border border-purple-200 bg-[#F7F4FA]/50 ps-10 pe-3 text-sm text-[#171321] focus:border-[#4A1D6E] focus:bg-white focus:outline-none"
            />
            <Search className="absolute start-3 top-3 h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>

          <div>
            <label htmlFor="catalog-branding-filter" className="sr-only">
              שיטת מיתוג
            </label>
            <select
              id="catalog-branding-filter"
              value={brandingFilter}
              onChange={(e) => setBrandingFilter(e.target.value)}
              aria-label="סינון לפי שיטת מיתוג"
              className="h-11 w-full rounded-lg border border-purple-200 bg-white pr-3 pl-9 text-sm text-[#171321]"
            >
              <option value="all">כל שיטות המיתוג</option>
              {Object.entries(BRANDING_METHOD_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="catalog-audience-filter" className="sr-only">
              קהל יעד
            </label>
            <select
              id="catalog-audience-filter"
              value={audienceFilter}
              onChange={(e) => setAudienceFilter(e.target.value)}
              aria-label="סינון לפי קהל יעד"
              className="h-11 w-full rounded-lg border border-purple-200 bg-white pr-3 pl-9 text-sm text-[#171321]"
            >
              <option value="all">כל קהלי היעד</option>
              <option value="עובדים ורווחה">עובדים ורווחה</option>
              <option value="לקוחות וחגים">לקוחות וחגים</option>
              <option value="כנסים ותערוכות">כנסים ותערוכות</option>
              <option value="צוותי שטח ועבודה">צוותי שטח ועבודה</option>
            </select>
          </div>

          <div>
            <label htmlFor="catalog-sort" className="sr-only">
              מיון מוצרים
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "default" | "name_asc" | "min_qty")}
              aria-label="מיון מוצרים"
              className="h-11 w-full rounded-lg border border-purple-200 bg-white pr-3 pl-9 text-sm text-[#171321]"
            >
              <option value="default">מיון: מומלצים</option>
              <option value="name_asc">שם: א-ת</option>
            </select>
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-700">
          מציג {visibleProducts.length} מתוך {filtered.length} מוצרים
        </p>
      </div>

      {/* Product Grid */}
      {visibleProducts.length === 0 ? (
        <div className="rounded-2xl border border-purple-100 bg-white p-12 text-center">
          <p className="text-base font-bold text-[#171321]">לא נמצאו מוצרים התואמים לחיפוש.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setBrandingFilter("all");
              setAudienceFilter("all");
            }}
            className="mt-4 min-h-[44px] rounded-lg bg-[#4A1D6E] px-5 text-sm font-bold text-white"
          >
            נקה סינונים
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Load More */}
      {visibleCount < filtered.length && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="min-h-[48px] rounded-xl border-2 border-[#4A1D6E] bg-white px-8 text-sm font-bold text-[#4A1D6E] hover:bg-[#F7F4FA]"
          >
            טען עוד מוצרים ({filtered.length - visibleCount} נותרו)
          </button>
        </div>
      )}

      {/* SEO FAQ Accordion */}
      {faqs.length > 0 && (
        <section className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
          <h2 className="mb-4 text-xl font-extrabold text-[#171321]">שאלות נפוצות</h2>
          <Accordion.Root type="single" collapsible className="divide-y divide-purple-100">
            {faqs.map((faq, idx) => (
              <Accordion.Item key={idx} value={`faq-${idx}`} className="py-2">
                <Accordion.Header>
                  <Accordion.Trigger className="flex min-h-[44px] w-full items-center justify-between text-start text-sm font-bold text-[#171321] hover:text-[#4A1D6E]">
                    <span>{faq.question}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#4A1D6E]" aria-hidden="true" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="pt-2 pb-3 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </section>
      )}
    </div>
  );
}
