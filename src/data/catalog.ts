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
    map.set(sku, {
      id: `mig-${sku}`,
      slug,
      sku,
      nameHe: item.nameHe,
      categorySlug: item.categorySlug,
      shortDescriptionHe: `מוצר פרסום איכותי מקטגוריית ${catNameHe} המתאים למיתוג לוגו עסקי.`,
      descriptionHe: `מוצר פרסום ומיתוג מקצועי מקטגוריית ${catNameHe} מבית מלכה לוי. כולל אישור גרפי לפני ייצור ואספקה לכל הארץ.`,
      images: [{ url: item.imageUrl, altHe: item.nameHe, isPrimary: true }],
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
