"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { HERO_STUDIO_IMAGE, CATEGORY_CARDS } from "@/data/featured-catalog";

const HERO_SLIDES = [
  {
    title: "בקבוקים תרמיים בחריטה",
    subtitle: "נירוסטה כפולת דופן עם לוגו",
    image: "/images/covers/bottles-mugs.webp",
    alt: "בקבוקים תרמיים צבעוניים ממותגים לעסקים",
    href: "/catalog/bottles-mugs",
  },
  {
    title: "ביגוד וטקסטיל ממותג",
    subtitle: "חולצות, פולו וכובעים ברקמה והדפסה",
    image: "/images/covers/textile-workwear.webp",
    alt: "ביגוד עבודה וטקסטיל ממותג לעסקים",
    href: "/catalog/textile-workwear",
  },
  {
    title: "תיקים וצידניות עם לוגו",
    subtitle: "תיקי גב, כנסים וצידניות לאירועים",
    image: "/images/covers/bags-luggage.webp",
    alt: "תיקים ממותגים לעסקים וכנסים",
    href: "/catalog/bags-luggage",
  },
  {
    title: "גאדג'טים ומוצרי USB",
    subtitle: "מטענים, דיסק און קי ואביזרי טכנולוגיה",
    image: "/images/covers/usb-electronics.webp",
    alt: "גאדג'טים ומוצרי USB ממותגים",
    href: "/catalog/usb-electronics",
  },
  {
    title: "מתנות ומארזי חג",
    subtitle: "מארזים יוקרתיים לעובדים ולקוחות",
    image: "/images/covers/misc-gifts.webp",
    alt: "מתנות ומארזי חג ממותגים",
    href: "/catalog/misc-gifts",
  },
];

export function HeroSection({
  heroTitle,
  heroSubtitle,
  heroCtaLabel,
  accentColor,
}: {
  heroTitle?: string;
  heroSubtitle?: string;
  heroCtaLabel?: string;
  accentColor?: string;
} = {}) {
  void heroTitle;
  void heroSubtitle;
  void heroCtaLabel;
  void accentColor;
  const sectionRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || paused) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[slideIndex];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const handleMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      setPointer({ x: nx, y: ny });
    };

    const el = sectionRef.current;
    el?.addEventListener("mousemove", handleMove, { passive: true });
    return () => el?.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      data-sc-section
      className="relative overflow-hidden bg-[var(--sc-canvas)] border-b border-[#EAE5F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Plane 3: Typography with localized scrim behind text */}
          <div className="lg:col-span-6 relative z-20">
            <div className="relative rounded-2xl bg-white/90 p-2 sm:p-4 lg:bg-transparent lg:p-0">
              <p className="text-sm font-semibold tracking-wide text-[var(--sc-accent)] mb-3">
                מלכה לוי מוצרי פרסום ומיתוג
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[var(--sc-ink)] leading-[1.12] tracking-[-0.025em] mb-5">
                מוצרי פרסום ומתנות ממותגות שמשאירים חותם
              </h1>
              <p className="text-base sm:text-lg text-[var(--sc-ink-soft)] leading-relaxed max-w-[58ch] mb-8">
                מעל 20 שנות ניסיון במיתוג לעסקים, ארגונים, ועדי עובדים וקבלנים. בקבוקים תרמיים,
                טקסטיל, תיקים, צידניות, מוצרי USB ומתנות חג עם הלוגו שלכם, בטיפול אישי מהדוגמה ועד האספקה.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--sc-accent)] px-6 py-3.5 text-base font-bold text-[var(--sc-accent-ink)] shadow-sm transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none min-h-[48px]"
                >
                  <span>בקשו הצעת מחיר</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8CFE4] bg-[var(--sc-surface)] px-5 py-3.5 text-base font-semibold text-[var(--sc-ink)] transition-transform duration-150 hover:-translate-y-0.5 min-h-[48px]"
                >
                  <MessageCircle className="h-5 w-5 text-[#1F7A4C]" aria-hidden="true" />
                  <span>וואטסאפ ישיר</span>
                </a>
              </div>

              {/* Mobile (< lg): Compact horizontal showcase card below CTAs */}
              <div
                className="mt-6 lg:hidden"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
              >
                <div className="flex items-center gap-3.5 rounded-2xl border border-purple-200 bg-white p-3 shadow-md">
                  <Link
                    href={activeSlide.href}
                    className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#FAFAFC] p-1.5"
                  >
                    <Image
                      src={activeSlide.image}
                      alt={activeSlide.alt}
                      fill
                      sizes="96px"
                      className="object-contain object-center transition-opacity duration-300"
                    />
                  </Link>
                  <div className="min-w-0 flex-1 text-start">
                    <Link href={activeSlide.href} className="block hover:text-[#4A1D6E]">
                      <p className="truncate text-sm font-bold text-[var(--sc-ink)]">
                        {activeSlide.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-700">
                        {activeSlide.subtitle}
                      </p>
                    </Link>
                    <div className="mt-1 flex items-center gap-1" role="group" aria-label="בחירת מוצר דגל">
                      {HERO_SLIDES.map((s, idx) => (
                        <button
                          key={s.href}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          aria-label={`הצג ${s.title}`}
                          aria-pressed={idx === slideIndex}
                          className="inline-flex min-h-[36px] min-w-[28px] items-center justify-center"
                        >
                          <span
                            className={`h-2 rounded-full transition-all ${
                              idx === slideIndex ? "w-5 bg-[#4A1D6E]" : "w-2 bg-purple-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Plane 1 & 2: Dimensional Stage (Desktop lg+ only) */}
          <div className="hidden lg:block lg:col-span-6 relative min-h-[480px]">
            {/* Plane 1: Background studio environment */}
            <div
              className="ml-diagonal-frame relative h-[320px] sm:h-[400px] lg:h-[460px] w-full overflow-hidden rounded-2xl bg-[var(--sc-surface)] sc-card-depth"
              style={{
                transform: `translate3d(${(pointer.x * -8).toFixed(1)}px, ${(pointer.y * -8).toFixed(1)}px, 0)`,
                transition: "transform 220ms ease-out",
              }}
            >
              <Image
                src="/images/brand/hero-office.webp"
                alt="סביבת עבודה עסקית עם מוצרי מיתוג ומתנות לחברות"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-[#4A1D6E]/12" aria-hidden="true" />
            </div>

            {/* Plane 2: Foreground overlapping rotating showcase card */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              className="absolute -bottom-4 -start-6 z-10 w-[260px] overflow-hidden rounded-2xl border border-purple-200 bg-white p-2.5 shadow-xl"
              style={{
                transform: `translate3d(${(pointer.x * 14).toFixed(1)}px, ${(pointer.y * 14).toFixed(1)}px, 0)`,
                transition: "transform 180ms ease-out",
              }}
            >
              <Link href={activeSlide.href} className="block group">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white p-2">
                  <Image
                    src={activeSlide.image}
                    alt={activeSlide.alt}
                    fill
                    sizes="260px"
                    className="object-contain object-center transition-opacity duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="pt-2.5 pb-1 px-1">
                  <p className="text-sm font-bold text-[var(--sc-ink)] group-hover:text-[#4A1D6E]">
                    {activeSlide.title}
                  </p>
                  <p className="text-xs text-slate-700 mt-0.5">{activeSlide.subtitle}</p>
                </div>
              </Link>
              <div className="mt-1 flex items-center justify-center gap-1 pb-1" role="group" aria-label="בחירת מוצר דגל">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.href}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`הצג ${s.title}`}
                    aria-pressed={idx === slideIndex}
                    className="inline-flex min-h-[36px] min-w-[28px] items-center justify-center"
                  >
                    <span
                      className={`h-2 rounded-full transition-all ${
                        idx === slideIndex ? "w-5 bg-[#4A1D6E]" : "w-2 bg-purple-300 hover:bg-purple-400"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
