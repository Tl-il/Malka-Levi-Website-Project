import type { BrandingMethod, Product } from "@/types";
import { LEGACY_CATEGORIES } from "./site-config";
import migratedProducts from "../../db/migrated-products.json";
import batch2Products from "./batch2-products.json";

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

const NEW_CATALOG_PRODUCTS: Product[] = [
  {
    id: "new-angel-metallic-pen",
    slug: "angel-metallic-pen",
    sku: "angel-metallic-pen",
    nameHe: "עט מתכת מטאלי דגם אנג׳ל",
    categorySlug: "office-accessories",
    shortDescriptionHe:
      "עט מתכת לחיצתי אלגנטי בגימור מטאלי מבריק, עם קליפס כסוף ומבחר צבעים עשיר למיתוג.",
    descriptionHe:
      "עט מתכת לחיצתי אלגנטי בגימור מטאלי מבריק, עם קליפס כסוף ומבחר צבעים עשיר למיתוג. מתאים לכנסים, למשרד ולחלוקה עסקית עם סקיצה לאישור לפני ייצור ואספקה לכל הארץ.",
    metaDescriptionHe:
      "עט מתכת מטאלי למיתוג בחריטת לייזר או הדפסת טמפון, במבחר צבעים קלאסיים לכנסים, למשרד ולחלוקה עסקית.",
    images: [
      {
        url: "/images/catalog/office-accessories/angel-metallic-pen/angel-metallic-pen-all-colors.webp",
        altHe: "עט מתכת מטאלי במבחר צבעים למיתוג",
        isPrimary: true,
      },
      {
        url: "/images/catalog/office-accessories/angel-metallic-pen/angel-metallic-pen-red.webp",
        altHe: "עט מתכת מטאלי בצבע אדום למיתוג",
        isPrimary: false,
      },
      {
        url: "/images/catalog/office-accessories/angel-metallic-pen/angel-metallic-pen-gold.webp",
        altHe: "עט מתכת מטאלי בצבע זהב שמפניה למיתוג",
        isPrimary: false,
      },
    ],
    colors: [
      { nameHe: "כסוף", hex: "#C0C0C0" },
      { nameHe: "לבן פנינה", hex: "#F5F5F0" },
      { nameHe: "שחור", hex: "#171321" },
      { nameHe: "ורוד פוקסיה", hex: "#D9387A" },
      { nameHe: "אדום", hex: "#C62828" },
      { nameHe: "ירוק", hex: "#2E7D32" },
      { nameHe: "כחול רויאל", hex: "#1E40AF" },
      { nameHe: "זהב שמפניה", hex: "#D4AF37" },
    ],
    colorImages: {
      "אדום": "/images/catalog/office-accessories/angel-metallic-pen/angel-metallic-pen-red.webp",
      "זהב שמפניה": "/images/catalog/office-accessories/angel-metallic-pen/angel-metallic-pen-gold.webp",
    },
    brandingMethods: ["laser_engraving", "pad_print"],
    minOrderQty: 1,
    leadTimeDaysHe: "7-10 ימי עסקים",
    specs: { קטגוריה: "אביזרי משרד", אספקה: "כל הארץ" },
    audienceTags: ["כנסים ותערוכות", "כנסים ואירועים", "עובדים ורווחה"],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "new-monsoon-classic-metal-pen",
    slug: "monsoon-classic-metal-pen",
    sku: "monsoon-classic-metal-pen",
    nameHe: "עט מתכת קלאסי דגם מונסון",
    categorySlug: "office-accessories",
    shortDescriptionHe:
      "עט מתכת קלאסי בעל מראה יוקרתי ומבנה מאוזן לכתיבה נוחה, זמין בקשת רחבה של צבעים מטאליים וצעירים.",
    descriptionHe:
      "עט מתכת קלאסי בעל מראה יוקרתי ומבנה מאוזן לכתיבה נוחה, זמין בקשת רחבה של צבעים מטאליים וצעירים. מתאים לאירועים, לכנסים ולמתנות עובדים עם סקיצה לאישור לפני ייצור.",
    metaDescriptionHe:
      "עט מתכת קלאסי למיתוג בחריטת לייזר או הדפסה, במגוון רחב של צבעים המתאימים לאירועים, לכנסים ולמתנות עובדים.",
    images: [
      {
        url: "/images/catalog/office-accessories/monsoon-classic-metal-pen/monsoon-classic-pen-all-colors.webp",
        altHe: "עט מתכת קלאסי במבחר צבעים רחב למיתוג",
        isPrimary: true,
      },
      {
        url: "/images/catalog/office-accessories/monsoon-classic-metal-pen/monsoon-classic-pen-metallic-set.webp",
        altHe: "עט מתכת קלאסי בגוונים מטאליים",
        isPrimary: false,
      },
      {
        url: "/images/catalog/office-accessories/monsoon-classic-metal-pen/monsoon-classic-pen-silver.webp",
        altHe: "עט מתכת קלאסי בצבע כסוף למיתוג",
        isPrimary: false,
      },
    ],
    colors: [
      { nameHe: "לבן", hex: "#FFFFFF" },
      { nameHe: "זהב שמפניה", hex: "#D4AF37" },
      { nameHe: "שחור", hex: "#171321" },
      { nameHe: "אפור", hex: "#6B7280" },
      { nameHe: "ירוק זית", hex: "#556B2F" },
      { nameHe: "תכלת", hex: "#38BDF8" },
      { nameHe: "כחול רויאל", hex: "#1E40AF" },
      { nameHe: "ירוק", hex: "#2E7D32" },
      { nameHe: "כתום", hex: "#EA580C" },
      { nameHe: "אדום", hex: "#C62828" },
      { nameHe: "סגול", hex: "#4A1D6E" },
      { nameHe: "כסוף", hex: "#C0C0C0" },
    ],
    colorImages: {
      "כסוף": "/images/catalog/office-accessories/monsoon-classic-metal-pen/monsoon-classic-pen-silver.webp",
    },
    brandingMethods: ["laser_engraving", "pad_print"],
    minOrderQty: 1,
    leadTimeDaysHe: "7-10 ימי עסקים",
    specs: { קטגוריה: "אביזרי משרד", אספקה: "כל הארץ" },
    audienceTags: ["כנסים ותערוכות", "כנסים ואירועים", "עובדים ורווחה"],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "new-monsoon-rose-gold-pen",
    slug: "monsoon-rose-gold-pen",
    sku: "monsoon-rose-gold-pen",
    nameHe: "עט מתכת עם גימור רוז גולד",
    categorySlug: "office-accessories",
    shortDescriptionHe:
      "עט מתכת מהודר בעיטור קליפס וטבעות בגימור רוז גולד, בחירה יוקרתית למתנות הנהלה, כנסים ופגישות עסקיות.",
    descriptionHe:
      "עט מתכת מהודר בעיטור קליפס וטבעות בגימור רוז גולד, בחירה יוקרתית למתנות הנהלה, כנסים ופגישות עסקיות. כולל סקיצה לאישור לפני ייצור ואספקה לכל הארץ.",
    metaDescriptionHe:
      "עט מתכת מהודר בגימור רוז גולד למיתוג בחריטת לייזר, בצבעים לבן, שמפניה, שחור וכחול רויאל.",
    images: [
      {
        url: "/images/catalog/office-accessories/monsoon-rose-gold-pen/monsoon-rose-gold-pen-all-colors.webp",
        altHe: "עט מתכת בגימור רוז גולד בארבעה צבעים למיתוג",
        isPrimary: true,
      },
    ],
    colors: [
      { nameHe: "לבן", hex: "#FFFFFF" },
      { nameHe: "זהב שמפניה", hex: "#D4AF37" },
      { nameHe: "שחור", hex: "#171321" },
      { nameHe: "כחול רויאל", hex: "#1E40AF" },
    ],
    brandingMethods: ["laser_engraving"],
    minOrderQty: 1,
    leadTimeDaysHe: "7-10 ימי עסקים",
    specs: { קטגוריה: "אביזרי משרד", אספקה: "כל הארץ" },
    audienceTags: ["הנהלה ולקוחות", "כנסים ואירועים"],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "new-thermo-mix-shaker",
    slug: "thermo-mix-shaker",
    sku: "thermo-mix-shaker",
    nameHe: "שייקר תרמי דו-דופן עם כדור ערבוב",
    categorySlug: "bottles-mugs",
    shortDescriptionHe:
      "שייקר תרמי מפלדת אל-חלד דו-דופן השומר על קור המשקה, כולל כדור ערבוב מנירוסטה, מכסה אטום וידית נשיאה נוחה.",
    descriptionHe:
      "שייקר תרמי מפלדת אל-חלד דו-דופן השומר על קור המשקה, כולל כדור ערבוב מנירוסטה, מכסה אטום וידית נשיאה נוחה. אידיאלי לחדר כושר ולמתנות עובדים, כולל סקיצה לאישור לפני ייצור.",
    metaDescriptionHe:
      "שייקר תרמי מנירוסטה עם כדור ערבוב וידית נשיאה למיתוג עם לוגו בשחור ולבן, אידיאלי לחדר כושר ולמתנות עובדים.",
    images: [
      {
        url: "/images/catalog/bottles-mugs/thermo-mix-shaker/thermo-mix-shaker-pair.webp",
        altHe: "שייקר תרמי דו-דופן בשחור ולבן עם כדור ערבוב",
        isPrimary: true,
      },
      {
        url: "/images/catalog/bottles-mugs/thermo-mix-shaker/thermo-mix-shaker-black.webp",
        altHe: "שייקר תרמי שחור מט עם כדור ערבוב מנירוסטה",
        isPrimary: false,
      },
      {
        url: "/images/catalog/bottles-mugs/thermo-mix-shaker/thermo-mix-shaker-white.webp",
        altHe: "שייקר תרמי לבן מט עם כדור ערבוב מנירוסטה",
        isPrimary: false,
      },
      {
        url: "/images/catalog/bottles-mugs/thermo-mix-shaker/thermo-mix-shaker-details.webp",
        altHe: "תקריבים של שייקר תרמי: פנים נירוסטה, פיה אטומה וידית נשיאה",
        isPrimary: false,
      },
    ],
    colors: [
      { nameHe: "שחור מט", hex: "#1F1F23" },
      { nameHe: "לבן מט", hex: "#F7F7F7" },
    ],
    colorImages: {
      "שחור מט": "/images/catalog/bottles-mugs/thermo-mix-shaker/thermo-mix-shaker-black.webp",
      "לבן מט": "/images/catalog/bottles-mugs/thermo-mix-shaker/thermo-mix-shaker-white.webp",
    },
    brandingMethods: ["laser_engraving", "screen_print"],
    minOrderQty: 1,
    leadTimeDaysHe: "7-10 ימי עסקים",
    specs: { קטגוריה: "בקבוקים וכוסות", אספקה: "כל הארץ" },
    audienceTags: ["עובדים ורווחה", "ספורט ואירועים"],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "new-metaluxe-cordless-table-lamp",
    slug: "metaluxe-cordless-table-lamp",
    sku: "metaluxe-cordless-table-lamp",
    nameHe: "מנורת שולחן מתכתית אלחוטית נטענת",
    categorySlug: "usb-electronics",
    shortDescriptionHe:
      "מנורת שולחן מעוצבת ממתכת ללא כבלים, בעיצוב נקי ומינימליסטי עם הפעלת מגע, מתאימה למשרד, לבית ולאירוח.",
    descriptionHe:
      "מנורת שולחן מעוצבת ממתכת ללא כבלים, בעיצוב נקי ומינימליסטי עם הפעלת מגע, מתאימה למשרד, לבית ולאירוח. מתנה יוקרתית לעובדים, למנהלים וללקוחות עסקיים עם סקיצה לאישור לפני ייצור.",
    metaDescriptionHe:
      "מנורת שולחן מתכתית אלחוטית ונטענת למיתוג עם לוגו, מתנה יוקרתית לעובדים, למנהלים וללקוחות עסקיים.",
    images: [
      {
        url: "/images/catalog/usb-electronics/metaluxe-cordless-table-lamp/metaluxe-table-lamp-pair.webp",
        altHe: "מנורת שולחן מתכתית אלחוטית בכסוף ושחור למיתוג",
        isPrimary: true,
      },
      {
        url: "/images/catalog/usb-electronics/metaluxe-cordless-table-lamp/metaluxe-table-lamp-silver.webp",
        altHe: "מנורת שולחן מתכתית אלחוטית בצבע כסוף מוברש",
        isPrimary: false,
      },
      {
        url: "/images/catalog/usb-electronics/metaluxe-cordless-table-lamp/metaluxe-table-lamp-black.webp",
        altHe: "מנורת שולחן מתכתית אלחוטית בצבע שחור מט",
        isPrimary: false,
      },
      {
        url: "/images/catalog/usb-electronics/metaluxe-cordless-table-lamp/metaluxe-table-lamp-lifestyle.webp",
        altHe: "מנורת שולחן מתכתית אלחוטית בפעולה בהפעלת מגע",
        isPrimary: false,
      },
    ],
    colors: [
      { nameHe: "כסוף מוברש", hex: "#B8BDC2" },
      { nameHe: "שחור מט", hex: "#1F1F23" },
    ],
    colorImages: {
      "כסוף מוברש": "/images/catalog/usb-electronics/metaluxe-cordless-table-lamp/metaluxe-table-lamp-silver.webp",
      "שחור מט": "/images/catalog/usb-electronics/metaluxe-cordless-table-lamp/metaluxe-table-lamp-black.webp",
    },
    brandingMethods: ["laser_engraving", "pad_print"],
    minOrderQty: 1,
    leadTimeDaysHe: "7-10 ימי עסקים",
    specs: { קטגוריה: "מוצרי חשמל / USB", אספקה: "כל הארץ" },
    audienceTags: ["הנהלה ולקוחות", "עובדים ורווחה"],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "new-swag-urban-waist-bag",
    slug: "swag-urban-waist-bag",
    sku: "swag-urban-waist-bag",
    nameHe: "פאוץ׳ בד אורבני למיתוג",
    categorySlug: "bags-luggage",
    shortDescriptionHe:
      "פאוץ׳ מותן או חזה מבד עמיד בגזרה נקייה, עם רוכסן ראשי נוח ורצועה מתכווננת, מושלם לאירועי חוץ, כנסים ונופש חברה.",
    descriptionHe:
      "פאוץ׳ מותן או חזה מבד עמיד בגזרה נקייה, עם רוכסן ראשי נוח ורצועה מתכווננת, מושלם לאירועי חוץ, כנסים ונופש חברה. כולל סקיצה לאישור לפני ייצור ואספקה לכל הארץ.",
    metaDescriptionHe:
      "פאוץ׳ בד אורבני למיתוג עם לוגו בשחור, כחול נייבי ובז׳, מתנה שימושית לאירועי חברה, לימי גיבוש ולעובדים.",
    images: [
      {
        url: "/images/catalog/bags-luggage/swag-urban-waist-bag/swag-waist-bag-all-colors.webp",
        altHe: "פאוץ׳ בד אורבני בשחור, כחול נייבי ובז׳ למיתוג",
        isPrimary: true,
      },
      {
        url: "/images/catalog/bags-luggage/swag-urban-waist-bag/swag-waist-bag-black.webp",
        altHe: "פאוץ׳ בד אורבני בצבע שחור למיתוג",
        isPrimary: false,
      },
      {
        url: "/images/catalog/bags-luggage/swag-urban-waist-bag/swag-waist-bag-blue.webp",
        altHe: "פאוץ׳ בד אורבני בצבע כחול נייבי למיתוג",
        isPrimary: false,
      },
      {
        url: "/images/catalog/bags-luggage/swag-urban-waist-bag/swag-waist-bag-beige.webp",
        altHe: "פאוץ׳ בד אורבני בצבע בז׳ למיתוג",
        isPrimary: false,
      },
    ],
    colors: [
      { nameHe: "שחור", hex: "#171321" },
      { nameHe: "כחול נייבי", hex: "#1E3A5F" },
      { nameHe: "בז׳", hex: "#D6C6B2" },
    ],
    colorImages: {
      "שחור": "/images/catalog/bags-luggage/swag-urban-waist-bag/swag-waist-bag-black.webp",
      "כחול נייבי": "/images/catalog/bags-luggage/swag-urban-waist-bag/swag-waist-bag-blue.webp",
      "בז׳": "/images/catalog/bags-luggage/swag-urban-waist-bag/swag-waist-bag-beige.webp",
    },
    brandingMethods: ["screen_print", "dtf_print", "embroidery"],
    minOrderQty: 1,
    leadTimeDaysHe: "7-10 ימי עסקים",
    specs: { קטגוריה: "תיקים ומזוודות", אספקה: "כל הארץ" },
    audienceTags: ["כנסים ותערוכות", "צוותי שטח ועבודה", "ימי גיבוש ונופש", "עובדים ורווחה"],
    isFeatured: true,
    isActive: true,
  },
];

const ALL_GENERATED_PRODUCTS: Product[] = (() => {
  const map = new Map<string, Product>();
  for (const newProd of [...NEW_CATALOG_PRODUCTS, ...(batch2Products as unknown as Product[])]) {
    map.set(newProd.sku, newProd);
  }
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
      shortDescriptionHe: `${cleanName}, מוצר מיתוג מקטגוריית ${catNameHe} מבית מלכה לוי, זמין עם הדפסת לוגו לעסקים וארגונים.`,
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

export function getProductImageForColor(
  product: Product,
  colorNameHe?: string
): { url: string; altHe: string } {
  const colorUrl = colorNameHe ? product.colorImages?.[colorNameHe] : undefined;
  if (colorUrl) {
    const matched = product.images.find((img) => img.url === colorUrl);
    return {
      url: colorUrl,
      altHe: matched?.altHe || `${product.nameHe} בצבע ${colorNameHe}`,
    };
  }
  const primary = product.images[0];
  return {
    url: primary?.url || "",
    altHe: primary?.altHe || product.nameHe,
  };
}
