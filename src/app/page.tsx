import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { AudienceMatcherSection } from "@/components/home/AudienceMatcherSection";
import { BrandingMethodsShowcase } from "@/components/home/BrandingMethodsShowcase";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { AboutContactSection } from "@/components/home/AboutContactSection";
import { ScrollProgressObserver } from "@/lib/use-scroll-progress";
import { SITE_CONFIG } from "@/data/site-config";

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

export default function HomePage() {
  return (
    <>
      <ScrollProgressObserver />
      <HeroSection />
      <CategoriesGrid />
      <BrandingMethodsShowcase />
      <AudienceMatcherSection />
      <AboutContactSection />
    </>
  );
}
