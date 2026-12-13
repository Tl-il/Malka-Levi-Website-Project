import type { Metadata } from "next";
import { AboutContactSection } from "@/components/home/AboutContactSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: `אודות | ${SITE_CONFIG.businessNameHe}`,
  description:
    "מלכה לוי מוצרי פרסום ומיתוג — מעל 20 שנות ניסיון במיתוג לעסקים, ארגונים, ועדי עובדים וקבלנים.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-100 bg-[#FAFAFC] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-[#171321] sm:text-4xl">
            אודות {SITE_CONFIG.businessNameHe}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            מעל 20 שנות ניסיון בהתאמת מוצרי פרסום, מתנות ממותגות וביגוד עבודה לעסקים,
            מוסדות, ועדי עובדים וקבלנים בפריסה ארצית.
          </p>
        </div>
      </section>
      <AboutContactSection />
    </div>
  );
}
