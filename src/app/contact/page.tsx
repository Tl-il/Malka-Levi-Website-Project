import type { Metadata } from "next";
import { getStaticPageOverride } from "@/lib/cms-db";

export const dynamic = "force-dynamic";
import { AboutContactSection } from "@/components/home/AboutContactSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "צור קשר",
  description:
    "מוקד יצירת קשר מהירה עם מלכה לוי מוצרי פרסום ומיתוג - טלפון 052-8505065, וואטסאפ, דוא״ל וטופס הצעת מחיר.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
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

export default async function ContactPage() {
  const cmsOverride = await getStaticPageOverride("contact");
  void cmsOverride;
  return (
    <div className="bg-white pb-24">
      <section className="border-b border-slate-100 bg-[#FAFAFC] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold tracking-wide text-[#4A1D6E]">מוקד שירות ומכירות</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#171321] sm:text-4xl">
            צור קשר והצעת מחיר מהירה
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            שעות פעילות: א׳-ה׳ 07:00-20:00, ו׳ 06:30-13:30 | מענה מהיר בוואטסאפ ובטלפון{" "}
            <a href={SITE_CONFIG.phoneHref} className="font-bold text-[#4A1D6E] underline">
              {SITE_CONFIG.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>
      <AboutContactSection />
    </div>
  );
}
