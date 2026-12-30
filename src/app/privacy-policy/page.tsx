import type { Metadata } from "next";
import { getStaticPageOverride } from "@/lib/cms-db";

export const dynamic = "force-dynamic";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "מדיניות פרטיות",
  description: `מדיניות הפרטיות של ${SITE_CONFIG.businessNameHe} בהתאם לחוק הגנת הפרטיות (תיקון 13).`,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    url: "/privacy-policy",
    images: [
      {
        url: "/images/brand/hero-office.webp",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.businessNameHe,
      },
    ],
  },
};

export default async function PrivacyPolicyPage() {
  const cmsOverride = await getStaticPageOverride("privacy-policy");
  if (cmsOverride) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-[#171321]">{cmsOverride.title}</h1>
        <div className="mt-6 whitespace-pre-line text-base leading-relaxed text-[#171321]">
          {cmsOverride.content_md}
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-[#171321]">מדיניות פרטיות</h1>
      <p className="text-sm text-slate-600">
        בהתאם לחוק הגנת הפרטיות, התשמ״א-1981 (כולל תיקון מס׳ 13).
      </p>

      <section className="space-y-3 text-sm leading-relaxed text-slate-700">
        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">איסוף ושימוש במידע</h2>
        <p>
          בעת שליחת טופס יצירת קשר, בקשת הצעת מחיר או העלאת קובץ לוגו באתר{" "}
          <strong>{SITE_CONFIG.businessNameHe}</strong>, נאספים הפרטים שמסרתם מרצונכם (שם מלא,
          טלפון, דוא&quot;ל, שם חברה ותוכן הפנייה) אך ורק לצורך טיפול בפנייה, מתן הצעת מחיר והכנת סקיצה לאישור.
        </p>
        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">אבטחת מידע וקבצי לוגו</h2>
        <p>
          הפניות וקבצי הלוגו נשמרים בסביבה מאובטחת עם גישה מוגבלת למורשים בלבד ואינם נמכרים או
          מועברים לצדדים שלישיים לצורכי שיווק.
        </p>
        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">עוגיות (Cookies) וכלי מדידה</h2>
        <p>
          האתר עושה שימוש בשני סוגים של עוגיות וכלי מדידה: (1) <strong>עוגיות טכניות הכרחיות</strong>{" "}
          הנדרשות לתפעול התקין של האתר, כגון שמירת הפריטים בסל ההצעה והעדפות הנגישות והפרטיות שבחרתם;
          ו-(2) <strong>Google Analytics 4</strong> במצב Consent Mode v2 מתקדם: לפני אישור הבאנר מופעלת
          מדידה אנונימית ללא עוגיות (cookieless pings) לצורך ספירת מבקרים ושימושיות האתר ללא זיהוי אישי,
          ועוגיות ניתוח מלאות מופעלות רק לאחר אישורכם בבאנר העוגיות. באפשרותכם לבחור
          &quot;הכרחיות בלבד&quot; בכל עת או למחוק עוגיות דרך הגדרות הדפדפן.
        </p>
        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">זכות עיון ומחיקה</h2>
        <p>
          באפשרותכם לבקש עיון, תיקון או מחיקה של פרטיכם בכל עת בפנייה לדוא&quot;ל:{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#4A1D6E] underline">
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
