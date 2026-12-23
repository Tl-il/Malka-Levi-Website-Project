"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Accessibility, X, RotateCcw } from "lucide-react";
import type { AccessibilityPreferences } from "@/types";

const STORAGE_KEY = "ml_a11y_prefs";

const DEFAULT_PREFS: AccessibilityPreferences = {
  fontScale: 100,
  contrastMode: "default",
  highlightLinks: false,
  readableFont: false,
  stopAnimations: false,
  bigCursor: false,
  readingGuide: false,
};

function applyPrefsToDom(p: AccessibilityPreferences) {
  const root = document.documentElement;
  root.style.fontSize = p.fontScale === 100 ? "" : `${p.fontScale}%`;

  if (p.contrastMode === "default") {
    root.removeAttribute("data-a11y-contrast");
  } else {
    root.setAttribute("data-a11y-contrast", p.contrastMode);
  }

  const toggleAttr = (attr: string, enabled: boolean) => {
    if (enabled) root.setAttribute(attr, "true");
    else root.removeAttribute(attr);
  };

  toggleAttr("data-a11y-links", p.highlightLinks);
  toggleAttr("data-a11y-readable", p.readableFont);
  toggleAttr("data-a11y-stop-animations", p.stopAnimations);
  toggleAttr("data-a11y-big-cursor", p.bigCursor);
}

export function AccessibilityToolbar() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<AccessibilityPreferences>(DEFAULT_PREFS);
  const [guideY, setGuideY] = useState<number | null>(null);

  useEffect(() => {
    if (!prefs.readingGuide) {
      setGuideY(null);
      return;
    }
    const onMove = (e: MouseEvent) => setGuideY(e.clientY);
    const onFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && typeof target.getBoundingClientRect === "function") {
        const rect = target.getBoundingClientRect();
        setGuideY(rect.top + rect.height / 2);
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("focusin", onFocus, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("focusin", onFocus);
    };
  }, [prefs.readingGuide]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = { ...DEFAULT_PREFS, ...JSON.parse(raw) };
        setPrefs(parsed);
        applyPrefsToDom(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === "a" || e.key === "A" || e.key === "ש")) {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const updatePrefs = (next: AccessibilityPreferences) => {
    setPrefs(next);
    applyPrefsToDom(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const resetAll = () => updatePrefs(DEFAULT_PREFS);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="פתיחת תפריט נגישות (Alt+A)"
        className="ml-a11y-fab fixed bottom-[70px] start-4 z-40 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-white bg-[#4A1D6E] text-white shadow-lg transition-all hover:scale-105 md:bottom-5 md:start-5"
      >
        <Accessibility className="h-6 w-6" aria-hidden="true" />
      </button>

      {open && (
        <aside
          role="dialog"
          aria-label="כלי נגישות"
          dir="rtl"
          className="fixed bottom-[124px] start-4 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-purple-200 bg-white p-4 shadow-2xl md:bottom-20 md:start-5"
        >
          <div className="mb-3 flex items-center justify-between border-b border-purple-100 pb-2">
            <h2 className="text-sm font-extrabold text-[#4A1D6E]">
              כלי נגישות (ת״י 5568 AA)
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="סגירת תפריט נגישות"
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-slate-500 hover:bg-[#F7F4FA]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <p className="mb-1.5 font-bold text-[#171321]">גודל גופן ({prefs.fontScale}%)</p>
              <div className="grid grid-cols-5 gap-1">
                {([100, 112, 125, 137, 150] as const).map((scale) => (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => updatePrefs({ ...prefs, fontScale: scale })}
                    className={`min-h-[36px] rounded-md border font-bold ${
                      prefs.fontScale === scale
                        ? "border-[#4A1D6E] bg-[#4A1D6E] text-white"
                        : "border-purple-200 text-[#171321]"
                    }`}
                  >
                    {scale}%
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 font-bold text-[#171321]">ניגודיות ותצוגה</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ["default", "רגיל"],
                    ["high", "ניגודיות גבוהה"],
                    ["dark", "מצב כהה"],
                    ["monochrome", "גווני אפור"],
                  ] as const
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => updatePrefs({ ...prefs, contrastMode: mode })}
                    className={`min-h-[36px] rounded-md border px-2 font-medium ${
                      prefs.contrastMode === mode
                        ? "border-[#4A1D6E] bg-[#4A1D6E] text-white"
                        : "border-purple-200 text-[#171321]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ["highlightLinks", "הדגשת קישורים"],
                  ["readableFont", "גופן קריא"],
                  ["stopAnimations", "עצירת אנימציות"],
                  ["bigCursor", "סמן מוגדל"],
                  ["readingGuide", "קו קריאה"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={prefs[key]}
                  onClick={() => updatePrefs({ ...prefs, [key]: !prefs[key] })}
                  className={`min-h-[36px] rounded-md border px-2 font-medium ${
                    prefs[key]
                      ? "border-[#4A1D6E] bg-[#F7F4FA] font-bold text-[#4A1D6E]"
                      : "border-purple-200 text-[#171321]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-purple-100 pt-3">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-md px-2 font-bold text-slate-600 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>איפוס הגדרות</span>
              </button>

              <Link
                href="/accessibility"
                onClick={() => setOpen(false)}
                className="font-bold text-[#4A1D6E] underline"
              >
                הצהרת נגישות
              </Link>
            </div>
          </div>
        </aside>
      )}
      {prefs.readingGuide && guideY !== null && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 z-50 h-1 bg-[#4A1D6E]/75 shadow-sm"
          style={{ top: `${guideY}px` }}
        />
      )}
    </>
  );
}
