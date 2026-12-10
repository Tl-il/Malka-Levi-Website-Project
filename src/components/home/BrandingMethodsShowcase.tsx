"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface BrandingMethod {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  minQty: string;
  leadTime: string;
  suitableFor: string;
  image: string;
  imageAlt: string;
}

const BRANDING_METHODS: BrandingMethod[] = [
  {
    id: "laser",
    title: "חריטת לייזר מדויקת",
    subtitle: "עמידות מוחלטת למתכת, עץ ונירוסטה",
    description:
      "הלייזר מסיר שכבה מיקרונית מפני השטח וחושף את המתכת שמתחת, כך שהלוגו לעולם לא מתקלף או דוהה גם בשטיפה יומיומית.",
    minQty: "החל מ-25 יחידות",
    leadTime: "5 עד 7 ימי עסקים",
    suitableFor: "בקבוקים תרמיים, עטי מתכת, מארזי יוקרה ומוצרי USB",
    image: "/images/branding/laser-engraving.webp",
    imageAlt: "כוסות תרמיות צבעוניות המתאימות לחריטת לייזר מדויקת",
  },
  {
    id: "dtf",
    title: "הדפסת DTF ומשי צבעונית",
    subtitle: "צבעוניות מלאה וחדות צילומית",
    description:
      "התאמה מושלמת ללוגואים מרובי צבעים, גרדיאנטים ופרטים עדינים על גבי תיקים, צידניות, טקסטיל ומוצרי כנסים.",
    minQty: "החל מ-30 יחידות",
    leadTime: "5 עד 8 ימי עסקים",
    suitableFor: "תיקי גב, צידניות, חולצות עבודה ומוצרי בד",
    image: "/images/branding/dtf-screen-print.webp",
    imageAlt: "תיק גב מתקפל שחור להדפסת DTF ומשי",
  },
  {
    id: "embroidery",
    title: "רקמה ממוחשבת יוקרתית",
    subtitle: "טקסטורה תלת ממדית ונוכחות פרימיום",
    description:
      "תפירה צפופה בחוטי משי עמידים המעניקה לבגדי העבודה, הכובעים והגאדג'טים מראה ארגוני מוקפד לאורך שנים.",
    minQty: "החל מ-20 יחידות",
    leadTime: "7 עד 10 ימי עסקים",
    suitableFor: "חולצות פולו, מעילי פליז, כובעים ומגבות",
    image: "/images/branding/embroidery.webp",
    imageAlt: "כובע מצחייה רשת שחור לרקמה ממוחשבת",
  },
];

export function BrandingMethodsShowcase() {
  const stageRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncFromScroll = () => {
      if (motionQuery.matches) return;
      if (!stageRef.current) return;
      const raw = getComputedStyle(stageRef.current).getPropertyValue("--sc-p").trim();
      const p = Number.parseFloat(raw);
      if (Number.isNaN(p)) return;

      if (p < 0.34) {
        setActiveIndex(0);
      } else if (p < 0.68) {
        setActiveIndex(1);
      } else {
        setActiveIndex(2);
      }
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncFromScroll();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const current = BRANDING_METHODS[activeIndex];

  return (
    <section
      ref={stageRef}
      data-sc-section
      data-sc-mode="sticky"
      className="relative bg-[var(--sc-canvas)] border-b border-[#EAE5F0]"
    >
      {/* Mobile (< 768px): Fast touch-friendly tabs */}
      <div className="md:hidden px-4 py-12">
        <div className="mb-6 text-start">
          <h2 className="text-2xl font-extrabold text-[var(--sc-ink)]">
            מהלוגו שלך למוצר ביד
          </h2>
          <p className="mt-1.5 text-sm text-[var(--sc-ink-soft)] max-w-[54ch]">
            בחרו את טכניקת המיתוג המתאימה למוצר, לכמות ולתקציב שלכם
          </p>
        </div>

        <div
          className="flex gap-2 overflow-x-auto pb-2 mb-5"
          role="tablist"
          aria-label="טכניקות מיתוג"
        >
          {BRANDING_METHODS.map((method, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={method.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 min-h-[44px] rounded-full px-4 py-2 text-sm font-bold transition-transform duration-150 ${
                  selected
                    ? "bg-[var(--sc-accent)] text-[var(--sc-accent-ink)]"
                    : "border border-[#D8CFE4] bg-[var(--sc-surface)] text-[var(--sc-ink)]"
                }`}
              >
                {method.title}
              </button>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-2xl bg-[var(--sc-surface)] p-4 sc-card-depth">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white mb-4">
            <Image
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <h3 className="text-xl font-extrabold text-[var(--sc-ink)]">{current.title}</h3>
          <p className="mt-1 text-sm font-semibold text-[var(--sc-accent)]">{current.subtitle}</p>
          <p className="mt-2.5 text-sm text-[var(--sc-ink-soft)] leading-relaxed">
            {current.description}
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-white p-3.5 text-xs">
            <div>
              <dt className="text-[var(--sc-ink-soft)]">כמות מינימום</dt>
              <dd className="mt-0.5 font-bold text-[var(--sc-ink)]">{current.minQty}</dd>
            </div>
            <div>
              <dt className="text-[var(--sc-ink-soft)]">זמן אספקה</dt>
              <dd className="mt-0.5 font-bold text-[var(--sc-ink)]">{current.leadTime}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Desktop (>= 768px): Sticky Split-Stage with clip-path transition */}
      <div className="hidden md:block min-h-[210vh]">
        <div className="sticky top-16 flex min-h-[calc(100vh-4rem)] items-center py-12">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-12 gap-10 items-center">
              {/* Right column (RTL start): Specs, min quantity, delivery time */}
              <div className="col-span-5 text-start">
                <h2 className="text-3xl lg:text-4xl font-extrabold text-[var(--sc-ink)] leading-tight">
                  מהלוגו שלך למוצר ביד
                </h2>
                <p className="mt-3 text-base text-[var(--sc-ink-soft)] max-w-[50ch]">
                  גלילה אחת חושפת את שלוש טכניקות המיתוג המרכזיות שלנו, עם התאמה מלאה לסוג החומר ולכמות.
                </p>

                {/* Technique selector pills (also clickable for accessibility & reduced-motion) */}
                <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="בחירת טכניקת מיתוג">
                  {BRANDING_METHODS.map((method, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveIndex(idx)}
                        className={`min-h-[40px] rounded-full px-4 py-1.5 text-sm font-bold transition-transform duration-150 hover:-translate-y-0.5 ${
                          selected
                            ? "bg-[var(--sc-accent)] text-[var(--sc-accent-ink)]"
                            : "border border-[#D8CFE4] bg-[var(--sc-surface)] text-[var(--sc-ink)]"
                        }`}
                      >
                        {method.title}
                      </button>
                    );
                  })}
                </div>

                {/* Active specification card */}
                <div className="mt-6 rounded-2xl bg-[var(--sc-surface)] p-6 sc-card-depth">
                  <h3 className="text-xl font-extrabold text-[var(--sc-ink)]">{current.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--sc-accent)]">
                    {current.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-[var(--sc-ink-soft)] leading-relaxed max-w-[56ch]">
                    {current.description}
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#E3DBE9] pt-4 text-sm">
                    <div>
                      <dt className="text-xs text-[var(--sc-ink-soft)]">כמות מינימום</dt>
                      <dd className="mt-0.5 font-bold text-[var(--sc-ink)]">{current.minQty}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--sc-ink-soft)]">זמן אספקה</dt>
                      <dd className="mt-0.5 font-bold text-[var(--sc-ink)]">{current.leadTime}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex items-start gap-2 text-xs text-[var(--sc-ink-soft)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--sc-accent)] mt-0.5" aria-hidden="true" />
                    <span>מתאים במיוחד ל: {current.suitableFor}</span>
                  </div>

                  <div className="mt-5">
                    <Link
                      href="/quote"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[var(--sc-accent)] hover:underline"
                    >
                      <span>להצעת מחיר בשיטה זו</span>
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Left column (RTL end): Product stage with clip-path transitions */}
              <div className="col-span-7 relative">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[var(--sc-surface)] sc-card-depth">
                  {BRANDING_METHODS.map((method, idx) => {
                    const isVisible = idx === activeIndex;
                    return (
                      <div
                        key={method.id}
                        aria-hidden={!isVisible}
                        className="absolute inset-0"
                        style={{
                          clipPath: isVisible ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
                          opacity: isVisible ? 1 : 0,
                          transition: "clip-path 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease",
                        }}
                      >
                        <Image
                          src={method.image}
                          alt={method.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 60vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
