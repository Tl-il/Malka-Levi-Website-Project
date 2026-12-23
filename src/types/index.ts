export type BrandingMethod =
  | "laser_engraving"
  | "screen_print"
  | "dtf_print"
  | "embroidery"
  | "blind_debossing"
  | "uv_print"
  | "pad_print";

export interface Category {
  id: string;
  slug: string;
  legacyPath: string;
  nameHe: string;
  h1He: string;
  seoTitle: string;
  seoDescription: string;
  introHe: string;
  coverImage: string;
  coverAltHe: string;
  displayOrder: number;
  faqs: Array<{ question: string; answer: string }>;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  nameHe: string;
  categorySlug: string;
  shortDescriptionHe: string;
  descriptionHe: string;
  metaDescriptionHe?: string;
  images: Array<{ url: string; altHe: string; isPrimary?: boolean }>;
  colors: Array<{ nameHe: string; hex: string }>;
  colorImages?: Record<string, string>;
  brandingMethods: BrandingMethod[];
  minOrderQty: number;
  leadTimeDaysHe: string;
  specs: Record<string, string>;
  audienceTags: string[];
  isFeatured?: boolean;
  isActive: boolean;
}

export interface QuoteCartItem {
  productId: string;
  sku: string;
  slug: string;
  nameHe: string;
  imageUrl: string;
  quantity: number;
  selectedColorHe?: string;
  brandingMethod?: BrandingMethod;
  notes?: string;
}

export interface AccessibilityPreferences {
  fontScale: 100 | 112 | 125 | 137 | 150;
  contrastMode: "default" | "high" | "dark" | "monochrome";
  highlightLinks: boolean;
  readableFont: boolean;
  stopAnimations: boolean;
  bigCursor: boolean;
  readingGuide: boolean;
}
