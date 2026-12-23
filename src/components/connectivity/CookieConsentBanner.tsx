"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "ml_cookie_consent_v1";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
        document.documentElement.setAttribute("data-cookie-banner", "open");
      }
    } catch {
      // Ignore
    }
    return () => {
      document.documentElement.removeAttribute("data-cookie-banner");
    };
  }, []);

  const handleChoice = (accepted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, accepted ? "granted" : "denied");
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag === "function") {
        w.gtag("consent", "update", {
          analytics_storage: accepted ? "granted" : "denied",
          ad_storage: accepted ? "granted" : "denied",
          ad_user_data: accepted ? "granted" : "denied",
          ad_personalization: accepted ? "granted" : "denied",
        });
      }
    } catch {
      // Ignore
    }
    document.documentElement.removeAttribute("data-cookie-banner");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="הודעת עוגיות ופרטיות"
      dir="rtl"
      className="fixed bottom-[62px] start-3 end-3 z-30 rounded-xl border border-purple-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-xs md:bottom-4 md:start-auto md:end-auto md:left-1/2 md:w-max md:max-w-[calc(100vw-160px)] md:-translate-x-1/2 xl:max-w-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 md:flex-nowrap">
        <p className="text-[11px] leading-snug text-slate-700">
          אנו משתמשים בעוגיות לתפעול האתר ושיפור החוויה.{" "}
          <Link
            href="/privacy-policy"
            className="whitespace-nowrap font-bold text-[#4A1D6E] underline"
          >
            מדיניות פרטיות
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleChoice(false)}
            className="min-h-[32px] whitespace-nowrap rounded-lg border border-purple-200 px-2.5 text-[11px] font-bold text-slate-700 hover:bg-[#F7F4FA]"
          >
            הכרחיות בלבד
          </button>
          <button
            type="button"
            onClick={() => handleChoice(true)}
            className="min-h-[32px] whitespace-nowrap rounded-lg bg-[#4A1D6E] px-3 text-[11px] font-bold text-white hover:bg-[#351252]"
          >
            אישור
          </button>
        </div>
      </div>
    </div>
  );
}
