import type { BrandingMethod, Product } from "@/types";
import { LEGACY_CATEGORIES } from "./site-config";
import { CATEGORY_CARDS, FEATURED_PRODUCTS } from "./featured-catalog";

export const BRANDING_METHOD_LABELS: Record<BrandingMethod, string> = {
  laser_engraving: "חריטת לייזר",
  screen_print: "הדפסת משי",
  dtf_print: "הדפסת DTF",
  embroidery: "רקמה ממוחשבת",
  blind_debossing: "הטבעה עיוורת",
  uv_print: "דפוס UV",
  pad_print: "הדפסת טמפון",
};

const SKU_PREFIXES: Record<string, string> = {
  "office-accessories": "OF",
  "textile-workwear": "TX",
  "bottles-mugs": "HP",
  "usb-electronics": "EL",
  keychains: "KC",
  "bags-luggage": "BG",
  coolers: "CL",
  "misc-gifts": "MG",
};

const ALL_GENERATED_PRODUCTS: Product[] = (() => {
  const map = new Map<string, Product>();
  for (const p of FEATURED_PRODUCTS) {
    map.set(p.sku, p);
  }

  for (const cat of LEGACY_CATEGORIES) {
    const card = CATEGORY_CARDS.find((c) => c.slug === cat.slug);
    const prefix = SKU_PREFIXES[cat.slug] || "ML";
    const imageUrl = card?.imageUrl || FEATURED_PRODUCTS[0].images[0].url;

    for (let i = 1; i <= cat.legacyCount; i++) {
      const sku = `${prefix}${String(i).padStart(4, "0")}`;
      if (map.has(sku)) continue;
      const slug = `${cat.slug}-${sku.toLowerCase()}`;
      map.set(sku, {
        id: `gen-${sku}`,
        slug,
        sku,
        nameHe: `${cat.nameHe} דגם ${sku}`,
        categorySlug: cat.slug,
        shortDescriptionHe: `מוצר פרסום איכותי מקטגוריית ${cat.nameHe} המתאים למיתוג לוגו עסקי.`,
        descriptionHe: `מוצר פרסום ומיתוג מקצועי מקטגוריית ${cat.nameHe} מבית מלכה לוי. כולל אישור גרפי לפני ייצור ואספקה לכל הארץ.`,
        images: [{ url: imageUrl, altHe: `${cat.nameHe} דגם ${sku}`, isPrimary: true }],
        colors: [
          { nameHe: "שחור", hex: "#171321" },
          { nameHe: "סגול מותג", hex: "#4A1D6E" },
        ],
        brandingMethods: ["laser_engraving", "screen_print", "uv_print"],
        minOrderQty: 50,
        leadTimeDaysHe: "7-10 ימי עסקים",
        specs: { קטגוריה: cat.nameHe, אספקה: "כל הארץ" },
        audienceTags: ["עובדים ורווחה", "לקוחות וחגים"],
        isFeatured: false,
        isActive: true,
      });
    }
  }

  return Array.from(map.values());
})();

export function getAllProducts(): Product[] {
  return ALL_GENERATED_PRODUCTS;
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return ALL_GENERATED_PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_GENERATED_PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string) {
  return LEGACY_CATEGORIES.find((c) => c.slug === slug);
}
