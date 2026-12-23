import type { Metadata } from "next";
import { getStaticPageOverride } from "@/lib/cms-db";

export const dynamic = "force-dynamic";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  description: `הצהרת נגישות של אתר ${SITE_CONFIG.businessNameHe} בהתאם לתקן ישראלי ת״י 5568 ו-WCAG 2.1 ברמה AA.`,
  alternates: {
    canonical: "/accessibility",
  },
  openGraph: {
    url: "/accessibility",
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

export default async function AccessibilityPage() {
  const cmsOverride = await getStaticPageOverride("accessibility");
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
      <h1 className="text-3xl font-extrabold text-[#171321]">הצהרת נגישות</h1>
      <p className="text-sm text-slate-700">עודכן לאחרונה: 13/12/2026</p>

      <section className="space-y-3 text-sm leading-relaxed text-slate-700">
        <p>
          אתר <strong>{SITE_CONFIG.businessNameHe}</strong> ({SITE_CONFIG.domain}) פועל מתוך מחויבות
          עמוקה להנגשת השירותים והמידע לכלל הציבור, ובכלל זה אנשים עם מוגבלות, בהתאם לחוק שוויון
          זכויות לאנשים עם מוגבלות ותקנותיו.
        </p>
        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">רמת התאימות וההתאמות שבוצעו</h2>
        <ul className="list-disc space-y-1.5 ps-5">
          <li>האתר עומד בדרישות תקן ישראלי ת״י 5568 והנחיות WCAG 2.1 ברמה AA.</li>
          <li>תמיכה מלאה בניווט מקלדת (Tab, Shift+Tab, Enter, Space, Esc) וקישור דילוג לתוכן הראשי.</li>
          <li>סרגל נגישות מובנה (קיצור מקלדת Alt+A) להגדלת גופן, ניגודיות גבוהה, מצב כהה, קו קריאה ועוד.</li>
          <li>
            האתר נבדק בדפדפנים Chrome, Edge, Safari ו-Firefox בגרסאות עדכניות, בניווט מקלדת מלא
            ובאמצעות קוראי המסך NVDA ו-VoiceOver.
          </li>
        </ul>

        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">הסדרי נגישות פיזיים ודרכי שירות</h2>
        <p>
          העסק פועל בעיקר במתן שירות טלפוני, דיגיטלי ובאמצעות וואטסאפ ללקוחות בכל רחבי הארץ. הגעה
          למשרד בכתובת {SITE_CONFIG.addressHe} מתאפשרת בתיאום מראש בלבד, וניתן לתאם מראש מענה נגיש
          מלא או פגישה מותאמת בטלפון{" "}
          <a href={SITE_CONFIG.phoneHref} className="font-bold text-[#4A1D6E] underline">
            {SITE_CONFIG.phoneDisplay}
          </a>
          .
        </p>

        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">דיווח על תקלת נגישות וחלופות שירות</h2>
        <p>
          אם נתקלתם בקושי בגלישה או בשימוש באתר, נשמח לסייע באופן מיידי ולהעמיד לרשותכם חלופה נגישה
          לכל שירות או מוצר. ניתן לפנות לרכז/ת הנגישות {SITE_CONFIG.accessibilityCoordinatorName}:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>
            טלפון:{" "}
            <a href={SITE_CONFIG.phoneHref} className="font-bold text-[#4A1D6E] underline">
              {SITE_CONFIG.phoneDisplay}
            </a>
          </li>
          <li>
            וואטסאפ:{" "}
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#4A1D6E] underline"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </li>
          <li>
            דוא&quot;ל:{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#4A1D6E] underline">
              {SITE_CONFIG.email}
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
