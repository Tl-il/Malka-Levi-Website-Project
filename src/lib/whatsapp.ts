import { SITE_CONFIG } from "@/data/site-config";
import type { BrandingMethod, QuoteCartItem } from "@/types";

const BRANDING_LABELS_HE: Record<BrandingMethod, string> = {
  laser_engraving: "חריטת לייזר",
  screen_print: "הדפסת משי",
  dtf_print: "הדפסת DTF צבעונית",
  embroidery: "רקמה ממוחשבת",
  blind_debossing: "הטבעה עיוורת",
  uv_print: "הדפסת UV",
  pad_print: "הדפסת טמפון",
};

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export function buildQuoteCartWhatsAppUrl(items: QuoteCartItem[], companyName?: string): string {
  if (items.length === 0) {
    return buildWhatsAppUrl();
  }
  const lines = [
    "שלום מלכה לוי, אשמח לקבל הצעת מחיר עבור המוצרים הבאים מהאתר:",
    ...(companyName ? [`חברה / ארגון: ${companyName}`] : []),
    "",
    ...items.map((item, idx) => {
      const method = item.brandingMethod ? ` | מיתוג: ${BRANDING_LABELS_HE[item.brandingMethod]}` : "";
      const color = item.selectedColorHe ? ` | צבע: ${item.selectedColorHe}` : "";
      return `${idx + 1}. ${item.nameHe} (מק"ט: ${item.sku}) - כמות: ${item.quantity}${color}${method}`;
    }),
  ];
  return buildWhatsAppUrl(lines.join("\n"));
}
