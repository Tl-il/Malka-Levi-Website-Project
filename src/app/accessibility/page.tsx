import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  description: `הצהרת נגישות של אתר ${SITE_CONFIG.businessNameHe} בהתאם לתקן ישראלי ת״י 5568 ו-WCAG 2.1 ברמה AA.`,
};

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-[#171321]">הצהרת נגישות</h1>
      <p className="text-sm text-slate-600">עודכן לאחרונה: דצמבר 2026</p>

      <section className="space-y-3 text-sm leading-relaxed text-slate-700">
        <p>
          אתר <strong>{SITE_CONFIG.businessNameHe}</strong> ({SITE_CONFIG.domain}) פועל מתוך מחויבות
          עמוקה להנגשת השירותים והמידע לכלל הציבור, ובכלל זה אנשים עם מוגבלות, בהתאם לחוק שוויון
          זכויות לאנשים עם מוגבלות ותקנותיו.
        </p>
        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">רמת התאימות וההתאמות שבוצעו</h2>
        <ul className="list-disc space-y-1.5 ps-5">
          <li>האתר עומד בדרישות תקן ישראלי ת״י 5568 והנחיות WCAG 2.1 ברמה AA.</li>
          <li>תמיכה מלאה בניווט מקלדת (Tab, Shift+Tab, Enter, Esc) וקישור דילוג לתוכן הראשי.</li>
          <li>סרגל נגישות מובנה (קיצור מקלדת Alt+A) להגדלת גופן, ניגודיות גבוהה, מצב כהה ועוד.</li>
          <li>תאימות לקוראי מסך (NVDA, VoiceOver) ותיאורי alt מפורטים לתמונות מוצרים.</li>
        </ul>

        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">הסדרי נגישות פיזיים</h2>
        <p>
          כתובת המשרד: {SITE_CONFIG.addressHe}. קבלת קהל בתיאום מראש בטלפון{" "}
          <a href={SITE_CONFIG.phoneHref} className="font-bold text-[#4A1D6E] underline">
            {SITE_CONFIG.phoneDisplay}
          </a>
          .
        </p>

        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">רכז/ת נגישות ויצירת קשר</h2>
        <p>
          רכז/ת נגישות: {SITE_CONFIG.accessibilityCoordinatorName} | טלפון:{" "}
          <a href={SITE_CONFIG.phoneHref} className="font-bold text-[#4A1D6E] underline">
            {SITE_CONFIG.phoneDisplay}
          </a>{" "}
          | דוא&quot;ל:{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#4A1D6E] underline">
            {SITE_CONFIG.email}
          </a>
        </p>
      </section>
    </div>
  );
}
