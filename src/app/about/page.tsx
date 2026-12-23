import type { Metadata } from "next";
import { getStaticPageOverride } from "@/lib/cms-db";

export const dynamic = "force-dynamic";
import Link from "next/link";
import { Award, CheckCircle2, Layers, ShieldCheck, Truck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "אודות",
  description:
    "מלכה לוי מוצרי פרסום ומיתוג - מעל 20 שנות ניסיון בייבוא, ייצור ומיתוג מוצרי פרסום וקד״מ לעסקים, ארגונים וועדי עובדים.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    url: "/about",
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

const CAPABILITIES = [
  {
    icon: Award,
    title: "מעל 20 שנות ניסיון B2B",
    description:
      "היכרות עמוקה עם צורכי חברות, מפעלים, ועדי עובדים, מוסדות אקדמיים וקבלנים בפריסה ארצית.",
  },
  {
    icon: Layers,
    title: "כל שיטות המיתוג תחת קורת גג אחת",
    description:
      "חריטת לייזר מדויקת, רקמה ממוחשבת יוקרתית, הדפסת משי, DTF צבעוני והדפסת UV בהתאמה לחומר המוצר.",
  },
  {
    icon: ShieldCheck,
    title: "בקרת איכות ואישור גרפי",
    description:
      "כל הזמנה עוברת אישור גרפי מסודר מראש לפני ייצור, כדי להבטיח תוצאה מדויקת ונאמנה למותג שלכם.",
  },
  {
    icon: Truck,
    title: "אספקה ארצית ועמידה בלוחות זמנים",
    description:
      "שירות אישי משלב בחירת המוצר ועד קבלת המשלוח במשרד, באתר העבודה או בכנס.",
  },
];

const PROCESS_STEPS = [
  { step: "01", title: "בחירת מוצרים", desc: "סיור בקטלוג או התייעצות אישית להתאמת המוצר לתקציב ולקהל היעד." },
  { step: "02", title: "שליחת לוגו ואישור גרפי", desc: "קבלת סקיצה גרפית מסודרת לאישורכם לפני תחילת העבודה." },
  { step: "03", title: "מיתוג ובקרת איכות", desc: "ביצוע המיתוג בטכנולוגיה המתאימה ובדיקת איכות קפדנית." },
  { step: "04", title: "אספקה מהירה", desc: "משלוח מסודר עד פתח העסק בכל רחבי הארץ." },
];

export default async function AboutPage() {
  const cmsOverride = await getStaticPageOverride("about");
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
    <div className="bg-white pb-20">
      <section className="border-b border-slate-100 bg-[#FAFAFC] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold tracking-wide text-[#4A1D6E]">אודות החברה</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#171321] sm:text-4xl">
            {SITE_CONFIG.businessNameHe}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            מאז הקמתה, מלכה לוי מוצרי פרסום ומיתוג מתמחה בייבוא, התאמה ומיתוג של מוצרי קד״מ,
            מתנות לעובדים וביגוד עבודה ממותג. אנו מלווים עסקים, ארגונים, מפעלים וועדי עובדים
            בפריסה ארצית, משלב הרעיון ועד קבלת המוצר המוגמר.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold text-[#171321]">היכולות והסטנדרט שלנו</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-2xl border border-purple-100 bg-[#FAFAFC] p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4A1D6E] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-[#171321]">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-purple-100 bg-[#F7F4FA]/60 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#171321]">תהליך העבודה שלנו</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="rounded-2xl border border-purple-100 bg-white p-6">
                <span className="font-mono text-lg font-extrabold text-[#4A1D6E]">{item.step}</span>
                <h3 className="mt-2 text-base font-bold text-[#171321]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/catalog"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#4A1D6E] px-6 text-sm font-bold text-white transition-colors hover:bg-[#3A1557]"
            >
              לצפייה בקטלוג המוצרים
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#4A1D6E] bg-white px-6 text-sm font-bold text-[#4A1D6E] transition-colors hover:bg-[#F7F4FA]"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>דברו איתנו / צור קשר</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
