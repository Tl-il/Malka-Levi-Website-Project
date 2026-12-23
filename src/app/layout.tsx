import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-config";
import { Header } from "@/components/layout/Header";
import { PromoBannersManager } from "@/components/promotions/PromoBannersManager";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { QuoteCartProvider } from "@/context/QuoteCartContext";
import { AccessibilityToolbar } from "@/components/accessibility/AccessibilityToolbar";
import { CookieConsentBanner } from "@/components/connectivity/CookieConsentBanner";
import { GoogleAnalytics } from "@/components/connectivity/GoogleAnalytics";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  display: "swap",
  variable: "--font-heebo",
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: SITE_CONFIG.businessNameHe,
    template: `%s | ${SITE_CONFIG.shortNameHe}`,
  },
  description: "מעל 20 שנות ניסיון במיתוג לעסקים, ארגונים, ועדי עובדים וקבלנים בכל הארץ.",
  openGraph: {
    locale: "he_IL",
    type: "website",
    siteName: SITE_CONFIG.businessNameHe,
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

const a11yInitScript = `
(function(){
  try {
    var raw = localStorage.getItem('ml_a11y_prefs');
    if (!raw) return;
    var p = JSON.parse(raw);
    var root = document.documentElement;
    if (p.fontScale && p.fontScale !== 100) root.style.fontSize = p.fontScale + '%';
    if (p.contrastMode && p.contrastMode !== 'default') root.setAttribute('data-a11y-contrast', p.contrastMode);
    if (p.highlightLinks) root.setAttribute('data-a11y-links', 'true');
    if (p.readableFont) root.setAttribute('data-a11y-readable', 'true');
    if (p.stopAnimations) root.setAttribute('data-a11y-stop-animations', 'true');
    if (p.bigCursor) root.setAttribute('data-a11y-big-cursor', 'true');
  } catch (e) {}
})();
`;

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_CONFIG.businessNameHe,
  url: SITE_CONFIG.domain,
  image: `${SITE_CONFIG.domain}/images/brand/hero-office.webp`,
  telephone: "+972-52-8505065",
  email: SITE_CONFIG.email,
  priceRange: "₪₪",
  areaServed: ["ישראל", "ראשון לציון והמרכז"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "יהודה הלוי 70",
    addressLocality: "ראשון לציון",
    postalCode: "75123",
    addressCountry: "IL",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+972-52-8505065",
    contactType: "שירות לקוחות והצעות מחיר",
    availableLanguage: ["Hebrew"],
    areaServed: "IL",
  },
  sameAs: [SITE_CONFIG.facebookUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} overflow-x-clip`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: a11yInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-white pb-[60px] font-sans text-[#171321] antialiased md:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:bg-[#4A1D6E] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          דלג לתוכן הראשי
        </a>
        <QuoteCartProvider>
          <PromoBannersManager />
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <MobileBottomBar />
          <AccessibilityToolbar />
          <CookieConsentBanner />
          <GoogleAnalytics />
        </QuoteCartProvider>
        <div className="hidden md:block">
          <WhatsAppFloat />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
