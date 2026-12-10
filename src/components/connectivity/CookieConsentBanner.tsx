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
      className="fixed bottom-[64px] inset-x-4 z-30 mx-auto max-w-3xl rounded-2xl border border-purple-200 bg-white p-4 shadow-xl md:bottom-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-700">
          אתר זה עושה שימוש בעוגיות (Cookies) לצורך תפעול תקין, שיפור חוויית הגלישה ומדידת ביצועים בהתאם ל
          <Link href="/privacy-policy" className="mx-1 font-bold text-[#4A1D6E] underline">
            מדיניות הפרטיות
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => handleChoice(false)}
            className="min-h-[40px] rounded-lg border border-purple-200 px-3 text-xs font-bold text-slate-700 hover:bg-[#F7F4FA]"
          >
            הכרחיות בלבד
          </button>
          <button
            type="button"
            onClick={() => handleChoice(true)}
            className="min-h-[40px] rounded-lg bg-[#4A1D6E] px-4 text-xs font-bold text-white hover:bg-[#351252]"
          >
            אישור הכל
          </button>
        </div>
      </div>
    </div>
  );
}
