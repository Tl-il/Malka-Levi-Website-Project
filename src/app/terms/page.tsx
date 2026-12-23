import type { Metadata } from "next";
import { getStaticPageOverride } from "@/lib/cms-db";

export const dynamic = "force-dynamic";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "תקנון ותנאי שימוש",
  description: `תקנון ותנאי שימוש באתר ${SITE_CONFIG.businessNameHe}.`,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    url: "/terms",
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

export default async function TermsPage() {
  const cmsOverride = await getStaticPageOverride("terms");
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
      <h1 className="text-3xl font-extrabold text-[#171321]">תקנון ותנאי שימוש</h1>

      <section className="space-y-3 text-sm leading-relaxed text-slate-700">
        <p>
          אתר <strong>{SITE_CONFIG.businessNameHe}</strong> מיועד להזמנות עסקיות (B2B) של מוצרי פרסום
          ומתנות ממותגות.
        </p>
        <h2 className="pt-2 text-lg font-bold text-[#4A1D6E]">הצעות מחיר ואישור גרפי</h2>
        <ul className="list-disc space-y-1.5 ps-5">
          <li>המחירים וזמינות המלאי נקבעים סופית בהצעת המחיר הרשמית בהתאם לכמות ולשיטת המיתוג.</li>
          <li>ייצור המוצרים מתחיל רק לאחר אישור גרפי סופי בכתב מצד הלקוח.</li>
          <li>כל הזכויות על התמונות, העיצובים והתכנים באתר שמורות למלכה לוי מוצרי פרסום ומיתוג.</li>
        </ul>
      </section>
    </div>
  );
}
