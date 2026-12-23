import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { AudienceMatcherSection } from "@/components/home/AudienceMatcherSection";
import { BrandingMethodsShowcase } from "@/components/home/BrandingMethodsShowcase";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { AboutContactSection } from "@/components/home/AboutContactSection";
import { ScrollProgressObserver } from "@/lib/use-scroll-progress";
import { SITE_CONFIG } from "@/data/site-config";
import { getSiteSettingsFromNeon, getCategoriesFromNeon, getMergedStorefrontProducts } from "@/lib/admin-db";
import { getActiveBrandingMethodsFromNeon } from "@/lib/branding-db";
import { getCmsSql } from "@/lib/cms-db";
import { PRODUCTS } from "@/data/catalog";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.businessNameHe} | מוצרי פרסום ומתנות ממותגות לעסקים`,
  description:
    "מלכה לוי - מעל 20 שנות ניסיון במיתוג לעסקים, ארגונים, ועדי עובדים וקבלנים. בקבוקים, טקסטיל, תיקים, צידניות, מוצרי USB ומתנות חג עם לוגו.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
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

export default async function HomePage() {
  let settings: Awaited<ReturnType<typeof getSiteSettingsFromNeon>> | null = null;
  let dynamicCategories: Array<{ slug: string; nameHe: string; coverImage?: string }> = [];
  let dynamicMethods: Awaited<ReturnType<typeof getActiveBrandingMethodsFromNeon>> = [];
  let storefrontProducts: Product[] = PRODUCTS;
  let faqs: Array<{ id: string; question: string; answer: string }> = [];
  let trustItems: Array<{ id: string; title: string; subtitle: string; image_url: string }> = [];

  try {
    const [s, cats, methods, mergedProducts, sql] = await Promise.all([
      getSiteSettingsFromNeon(),
      getCategoriesFromNeon(),
      getActiveBrandingMethodsFromNeon(),
      getMergedStorefrontProducts(),
      getCmsSql(),
    ]);
    settings = s;
    storefrontProducts = mergedProducts.length > 0 ? mergedProducts : PRODUCTS;
    dynamicCategories = cats
      .filter((c) => c.is_active !== false)
      .map((c) => ({ slug: c.slug, nameHe: c.name_he, coverImage: c.cover_image }));
    dynamicMethods = methods.filter((m) => m.show_in_showcase);
    faqs = (await sql`
      SELECT id, question, answer FROM faqs
      WHERE is_active = true AND (page_scope = 'all' OR page_scope = 'home')
      ORDER BY sort_order ASC
    `) as typeof faqs;
    trustItems = (await sql`
      SELECT id, title, subtitle, image_url FROM trust_items
      WHERE is_active = true
      ORDER BY sort_order ASC
    `) as typeof trustItems;
  } catch {
    // Fallback to static rendering if DB is unavailable
  }

  return (
    <>
      <ScrollProgressObserver />
      <HeroSection
        heroTitle={settings?.hero_title}
        heroSubtitle={settings?.hero_subtitle}
        heroCtaLabel={settings?.hero_cta_label}
      />
      <CategoriesGrid dynamicCategories={dynamicCategories} />
      <BrandingMethodsShowcase dynamicMethods={dynamicMethods} />
      <AudienceMatcherSection products={storefrontProducts} />
      {trustItems.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {trustItems.map((t) => (
              <div key={t.id} className="rounded-2xl border border-purple-100 bg-white p-5 shadow-xs">
                <p className="font-bold text-[#171321]">{t.title}</p>
                {t.subtitle && <p className="mt-1 text-sm text-slate-600">{t.subtitle}</p>}
              </div>
            ))}
          </div>
        </section>
      )}
      {faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center text-2xl font-extrabold text-[#171321]">שאלות נפוצות</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.id} className="rounded-2xl border border-purple-100 bg-white p-4 shadow-xs">
                <summary className="cursor-pointer font-bold text-[#171321]">{f.question}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      <AboutContactSection
        settings={
          settings
            ? {
                phone: settings.phone,
                whatsappNumber: settings.whatsapp_number,
                email: settings.email,
                hours: settings.hours,
                facebookUrl: settings.facebook_url,
              }
            : undefined
        }
      />
    </>
  );
}
