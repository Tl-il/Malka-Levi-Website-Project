"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle, Facebook } from "lucide-react";
import { SITE_CONFIG, LEGACY_CATEGORIES } from "@/data/site-config";

const LOGO_URL = "/images/brand/logo-ml.png";

export function Footer() {
  const [cmsNav, setCmsNav] = useState<Array<{ label_he: string; url: string }>>([]);

  useEffect(() => {
    fetch("/api/public/cms")
      .then((r) => r.json())
      .then((d: { navigation?: Array<{ location: string; label_he: string; url: string }> }) => {
        if (d.navigation) {
          setCmsNav(d.navigation.filter((n) => n.location === "footer"));
        }
      })
      .catch(() => {});
  }, []);
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <footer className="mt-16 bg-[#171321] text-slate-200">
      <div className="ml-brand-bar h-2 w-full" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-12 pb-24 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 rounded-lg bg-white px-3 py-2">
            <Image
              src={LOGO_URL}
              alt={SITE_CONFIG.businessNameHe}
              width={78}
              height={44}
              className="h-9 w-auto object-contain"
            />
            <span className="text-sm font-extrabold text-[#4A1D6E]">
              {SITE_CONFIG.shortNameHe}
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            מעל 20 שנות ניסיון במיתוג לעסקים, ארגונים, ועדי עובדים וקבלנים בכל הארץ.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="עמוד הפייסבוק של מלכה לוי"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-[#7A49A5]"
            >
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="שליחת הודעה בוואטסאפ"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-[#168A43] text-white transition-colors hover:bg-[#127337]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wide text-white">קטגוריות מוצרים</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {LEGACY_CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/catalog/${cat.slug}`}
                  className="inline-block py-0.5 text-slate-300 transition-colors hover:text-white"
                >
                  {cat.nameHe}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wide text-white">יצירת קשר ומידע</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#7A49A5]" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#7A49A5]" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A49A5]" aria-hidden="true" />
                <span>{SITE_CONFIG.addressHe}</span>
              </a>
            </li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-200">
            <Link href="/about" className="hover:text-white">
              אודות
            </Link>
            <Link href="/#branding-methods" className="hover:text-white">
              שיטות מיתוג
            </Link>
            <Link href="/blog" className="hover:text-white">
              מאמרים
            </Link>
            <Link href="/contact" className="hover:text-white">
              צור קשר
            </Link>
            <Link href="/accessibility" className="hover:text-white">
              הצהרת נגישות
            </Link>
            <Link href="/privacy-policy" className="hover:text-white">
              מדיניות פרטיות
            </Link>
            {cmsNav
              .filter(
                (item) =>
                  ![
                    "/about",
                    "/#branding-methods",
                    "/blog",
                    "/contact",
                    "/accessibility",
                    "/privacy-policy",
                    "/terms",
                  ].includes(item.url)
              )
              .map((item) => (
                <Link key={item.url} href={item.url} className="hover:text-white">
                  {item.label_he}
                </Link>
              ))}
            <Link href="/terms" className="hover:text-white">
              תקנון ותנאי שימוש
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {SITE_CONFIG.businessNameHe}. כל הזכויות שמורות.
      </div>
    </footer>
  );
}
