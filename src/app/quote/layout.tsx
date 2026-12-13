import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: `סל הצעת מחיר | ${SITE_CONFIG.businessNameHe}`,
  description:
    "סל הצעת מחיר למוצרי פרסום ומתנות ממותגות מבית מלכה לוי. הוסיפו מוצרים, ציינו כמויות וקבלו הצעת מחיר מהירה.",
  alternates: {
    canonical: "/quote",
  },
};

export default function QuoteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
