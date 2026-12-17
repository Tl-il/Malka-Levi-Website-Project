import type { BrandingMethod, Product } from "@/types";
import { LEGACY_CATEGORIES } from "./site-config";
import migratedProducts from "../../db/migrated-products.json";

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

const CATEGORY_BRANDING_METHODS: Record<string, BrandingMethod[]> = {
  "textile-workwear": ["embroidery", "dtf_print", "screen_print"],
  "bags-luggage": ["screen_print", "dtf_print", "embroidery"],
  coolers: ["screen_print", "dtf_print"],
  "office-accessories": ["laser_engraving", "uv_print", "pad_print", "blind_debossing"],
  "bottles-mugs": ["laser_engraving", "uv_print", "screen_print"],
  "usb-electronics": ["laser_engraving", "uv_print", "pad_print"],
  keychains: ["laser_engraving", "uv_print", "pad_print"],
  "misc-gifts": ["laser_engraving", "uv_print", "screen_print"],
};

function cleanProductTitle(raw: string): string {
  return raw
    .replace(/\b(?:TX|HP|OF|EL|KC|BG|CL|MG)\d{3,5}\b/gi, "")
    .replace(/\bT-BONE\s*\d+\b/gi, "")
    .replace(/\(\s*\)/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s\-–|]+|[\s\-–|]+$/g, "")
    .trim();
}

const ALL_GENERATED_PRODUCTS: Product[] = (() => {
  const map = new Map<string, Product>();
  const featuredCategories = new Set<string>();

  for (const item of migratedProducts) {
    const cat = LEGACY_CATEGORIES.find((c) => c.slug === item.categorySlug);
    const catNameHe = cat?.nameHe || "מוצר ממותג";
    const sku = item.sku;
    if (map.has(sku)) continue;
    const isActive = (item as { isActive?: boolean }).isActive !== false;
    const isFeatured = isActive && !featuredCategories.has(item.categorySlug);
    if (isFeatured) featuredCategories.add(item.categorySlug);
    const slug = `${item.categorySlug}-${sku.toLowerCase()}`;
    const cleanName = cleanProductTitle(item.nameHe);
    map.set(sku, {
      id: `mig-${sku}`,
      slug,
      sku,
      nameHe: cleanName,
      categorySlug: item.categorySlug,
      shortDescriptionHe: `${cleanName} — מוצר מיתוג מקטגוריית ${catNameHe} מבית מלכה לוי, זמין עם הדפסת לוגו לעסקים וארגונים.`,
      descriptionHe: `מוצר פרסום ומיתוג מקצועי מקטגוריית ${catNameHe} מבית מלכה לוי. כולל אישור גרפי לפני ייצור ואספקה לכל הארץ.`,
      images: [{ url: item.imageUrl, altHe: cleanName, isPrimary: true }],
      colors: [
        { nameHe: "שחור", hex: "#171321" },
        { nameHe: "סגול מותג", hex: "#4A1D6E" },
      ],
      brandingMethods: CATEGORY_BRANDING_METHODS[item.categorySlug] ?? [
        "laser_engraving",
        "screen_print",
        "uv_print",
      ],
      minOrderQty: 50,
      leadTimeDaysHe: "7-10 ימי עסקים",
      specs: { קטגוריה: catNameHe, אספקה: "כל הארץ" },
      audienceTags: ["עובדים ורווחה", "לקוחות וחגים"],
      isFeatured,
      isActive,
    });
  }

  return Array.from(map.values()).filter((p) => p.isActive);
})();

export const PRODUCTS = ALL_GENERATED_PRODUCTS;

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
