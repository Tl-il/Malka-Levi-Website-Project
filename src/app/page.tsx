import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { AudienceMatcherSection } from "@/components/home/AudienceMatcherSection";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { BrandingMethodsShowcase } from "@/components/home/BrandingMethodsShowcase";
import { AboutContactSection } from "@/components/home/AboutContactSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.businessNameHe} | מוצרי פרסום ומתנות ממותגות לעסקים`,
  description:
    "מלכה לוי - מעל 20 שנות ניסיון במיתוג לעסקים, ארגונים, ועדי עובדים וקבלנים. בקבוקים, טקסטיל, תיקים, צידניות, מוצרי USB ומתנות חג עם לוגו.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AudienceMatcherSection />
      <CategoriesGrid />
      <BrandingMethodsShowcase />
      <AboutContactSection />
    </>
  );
}
