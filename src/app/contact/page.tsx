import type { Metadata } from "next";
import { AboutContactSection } from "@/components/home/AboutContactSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: `צור קשר | ${SITE_CONFIG.businessNameHe}`,
  description:
    "צרו קשר עם מלכה לוי מוצרי פרסום ומיתוג לקבלת הצעת מחיר מהירה, ייעוץ אישי וליווי גרפי מלא.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-100 bg-[#FAFAFC] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-[#171321] sm:text-4xl">
            צור קשר
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            נשמח לעמוד לרשותכם בכל שאלה, התאמת מוצרים והצעת מחיר מותאמת אישית.
          </p>
        </div>
      </section>
      <AboutContactSection />
    </div>
  );
}
