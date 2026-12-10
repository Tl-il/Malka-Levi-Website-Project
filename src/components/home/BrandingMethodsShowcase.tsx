"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

const BRANDING_TABS = [
  {
    id: "laser",
    label: "חריטת לייזר",
    title: "חריטת לייזר מדויקת ועמידה לצמיתות",
    description:
      "הבחירה המועדפת למוצרי מתכת, נירוסטה ועץ. החריטה אינה נמחקת ומעניקה מראה יוקרתי ומדויק ללוגו שלכם.",
    materials: ["בקבוקי נירוסטה ותרמוסים", "עטי מתכת ומחזיקי מפתחות", "מוצרי עץ ובמבוק"],
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    imageAlt: "דוגמת חריטת לייזר על בקבוק תרמי נירוסטה",
  },
  {
    id: "embroidery",
    label: "רקמה ממוחשבת",
    title: "רקמה ממוחשבת יוקרתית לטקסטיל ותיקים",
    description:
      "רקמה צפופה ורב-צבעונית המחזיקה מעמד לאורך שנים וכביסות. אידיאלית למדי עבודה, כובעים ותיקי גב.",
    materials: ["חולצות פולו וז׳קטים", "כובעי מצחייה וכובעי חורף", "תיקי גב ותיקי מחשב"],
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    imageAlt: "דוגמת רקמה ממוחשבת על חולצת פולו",
  },
  {
    id: "screen-dtf",
    label: "הדפסת משי ו-DTF",
    title: "הדפסת משי ו-DTF בצבעים חדים",
    description:
      "פתרון משתלם ואיכותי להדפסות צבעוניות על שטחים גדולים, בכמויות קטנות וגדולות כאחד.",
    materials: ["חולצות טריקו ודריי-פיט", "צידניות ותיקי אל-בד", "בגדי עבודה ואפודים"],
    imageUrl: "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?auto=format&fit=crop&w=800&q=80",
    imageAlt: "דוגמת הדפסה צבעונית על צידנית ממותגת",
  },
  {
    id: "uv-deboss",
    label: "דפוס UV והטבעה",
    title: "דפוס UV דיגיטלי והטבעה עיוורת",
    description:
      "הדפסה ישירה בצבע מלא (כולל לכה סלקטיבית) או הטבעה יוקרתית למחברות, מוצרי אלקטרוניקה ואריזות.",
    materials: ["מחברות מנהלים וכריכות דמוי עור", "סוללות גיבוי ומוצרי USB", "מארזי מתנה וקופסאות"],
    imageUrl: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80",
    imageAlt: "דוגמת הטבעה ודפוס UV על מחברת מנהלים",
  },
] as const;

export function BrandingMethodsShowcase() {
  const [activeId, setActiveId] = useState<string>(BRANDING_TABS[0].id);
  const current = BRANDING_TABS.find((t) => t.id === activeId) || BRANDING_TABS[0];

  return (
    <section id="branding-methods" className="bg-[#F7F4FA] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-extrabold text-[#171321] sm:text-3xl">
            איך הלוגו שלכם ייראה על המוצר?
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            אנו מתאימים את שיטת המיתוג לסוג החומר, התקציב והנראות הרצויה
          </p>
        </div>

        {/* Interactive Tabs */}
        <div
          role="tablist"
          aria-label="שיטות מיתוג"
          className="mb-8 flex flex-wrap justify-center gap-2"
        >
          {BRANDING_TABS.map((tab) => {
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(tab.id)}
                className={`min-h-[44px] rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${
                  isSelected
                    ? "bg-[#4A1D6E] text-white shadow-sm"
                    : "border border-purple-200 bg-white text-[#171321] hover:bg-purple-50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <div
          role="tabpanel"
          className="grid items-center gap-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-10"
        >
          <div className="space-y-4 lg:col-span-7">
            <h3 className="text-xl font-extrabold text-[#4A1D6E] sm:text-2xl">
              {current.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {current.description}
            </p>
            <div>
              <p className="mb-2 text-xs font-bold text-[#171321]">מתאים במיוחד עבור:</p>
              <ul className="space-y-2">
                {current.materials.map((mat) => (
                  <li key={mat} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4A1D6E]" aria-hidden="true" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#4A1D6E] px-5 text-sm font-bold text-white hover:bg-[#351252]"
              >
                <span>התייעצות עם מומחה מיתוג</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#FAFAFC] p-4 lg:col-span-5">
            <Image
              src={current.imageUrl}
              alt={current.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-contain p-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
