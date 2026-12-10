export const SITE_CONFIG = {
  businessNameHe: "מלכה לוי - מוצרי פרסום ומיתוג",
  shortNameHe: "מלכה לוי",
  domain: "https://www.malka-levi.co.il",
  phoneDisplay: "052-8505065",
  phoneHref: "tel:+972528505065",
  whatsappNumber: "972528505065",
  whatsappDefaultMessage:
    "שלום מלכה לוי, הגעתי דרך האתר ואשמח לקבל הצעת מחיר למוצרי פרסום.",
  email: "malka_cp@bezeqint.net",
  addressHe: "יהודה הלוי 70 / ת.ד. 2385 מיקוד 75123, ראשון לציון",
  wazeUrl:
    "https://waze.com/ul?q=%D7%99%D7%94%D7%95%D7%93%D7%94+%D7%94%D7%9C%D7%95%D7%99+70+%D7%A8%D7%90%D7%A9%D7%95%D7%9F+%D7%9C%D7%A6%D7%99%D7%95%D7%9F",
  facebookUrl: "https://www.facebook.com/malkalevi.marketing",
  accessibilityCoordinatorName: "[להשלמה לפני עלייה לאוויר]",
  colors: {
    primary: "#4A1D6E",
    primaryDark: "#351252",
    lilac: "#7A49A5",
    surface: "#F7F4FA",
    ink: "#171321",
  },
} as const;

export const LEGACY_CATEGORIES = [
  { slug: "office-accessories", legacyPath: "/אביזרי-שולחן", nameHe: "אביזרי משרד", h1He: "אביזרי משרד ושולחן ממותגים", legacyCount: 22 },
  { slug: "textile-workwear", legacyPath: "/חולצות-וכובעים", nameHe: "טקסטיל ובגדי עבודה", h1He: "מוצרי טקסטיל ובגדי עבודה ממותגים", legacyCount: 30 },
  { slug: "bottles-mugs", legacyPath: "/בקבוקים-וכוסות", nameHe: "בקבוקים וכוסות", h1He: "בקבוקים וכוסות ממותגים לעסקים", legacyCount: 12 },
  { slug: "usb-electronics", legacyPath: "/מוצרי-usb", nameHe: "מוצרי חשמל / USB", h1He: "מוצרי USB ואלקטרוניקה ממותגים", legacyCount: 43 },
  { slug: "keychains", legacyPath: "/מחזיקי-מפתחות", nameHe: "מחזיקי מפתחות", h1He: "מחזיקי מפתחות ממותגים לעסקים", legacyCount: 6 },
  { slug: "bags-luggage", legacyPath: "/תיקים-ומזוודות", nameHe: "תיקים ומזוודות", h1He: "תיקים ומזוודות ממותגים לעסקים", legacyCount: 32 },
  { slug: "coolers", legacyPath: "/צידניות", nameHe: "צידניות", h1He: "צידניות ממותגות לעסקים", legacyCount: 8 },
  { slug: "misc-gifts", legacyPath: "/שונות", nameHe: "שונות ומתנות", h1He: "עוד מוצרי פרסום ומתנות ממותגות", legacyCount: 25 },
] as const;
