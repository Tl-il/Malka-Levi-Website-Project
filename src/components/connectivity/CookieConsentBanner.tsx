"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "ml_cookie_consent_v1";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore
    }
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
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="הודעת עוגיות ופרטיות"
      dir="rtl"
      className="fixed bottom-[64px] start-4 end-4 z-30 rounded-xl border border-purple-200 bg-white/95 p-3 shadow-lg backdrop-blur-xs sm:start-auto sm:left-1/2 sm:-translate-x-1/2 sm:max-w-md md:bottom-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-snug text-slate-700">
          אנו משתמשים בעוגיות לתפעול תקין ושיפור החוויה.{" "}
          <Link href="/privacy-policy" className="font-bold text-[#4A1D6E] underline">
            מדיניות פרטיות
          </Link>
        </p>
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            onClick={() => handleChoice(false)}
            className="min-h-[36px] rounded-lg border border-purple-200 px-2.5 text-[11px] font-bold text-slate-700 hover:bg-[#F7F4FA]"
          >
            הכרחיות
          </button>
          <button
            type="button"
            onClick={() => handleChoice(true)}
            className="min-h-[36px] rounded-lg bg-[#4A1D6E] px-3 text-[11px] font-bold text-white hover:bg-[#351252]"
          >
            אישור
          </button>
        </div>
      </div>
    </div>
  );
}
