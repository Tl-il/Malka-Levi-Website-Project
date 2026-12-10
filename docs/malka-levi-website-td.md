# Technical Design Document (TD): Malka Levi Promotional Products — Upgraded B2B Website Specification
Target Reference Site: https://www.malka-levi.co.il/
Business Name: מלכה לוי - מוצרי פרסום ומיתוג (Malka Levi — Promotional Products & Branding)
Document Purpose: Complete, deterministic Technical Design Document (TD) engineered so an AI coding model (or engineering team) can build a 1:1 parity + strategically upgraded, IS 5568 / WCAG 2.1 AA accessible, high-converting Israeli B2B website directly from this specification.
Audit Date: 2026-12-09
Locale & Direction: he-IL, dir="rtl" (Hebrew primary, full RTL layout)

## 1. AI Builder Execution Contract
If you are an AI coding agent implementing this TD, treat every section below as an authoritative engineering contract:

- Preserve Brand Parity: Retain the brand identity (two-tone purple ML logo mark + "מלכה לוי - מוצרי פרסום", deep purple & lilac palette, clean white product cards, sticky 2-tier header, contact channels 052-8505065 and malka_cp@bezeqint.net, and all 8 core product categories).
- Eliminate Every Legacy Defect: Fix all bugs and compliance gaps documented in Section 2 (broken category routing, flat image-only catalog, missing צידניות homepage card, missing accessibility widget/statement/skip-link, missing privacy policy & consent, English validation messages, non-required phone/email fields, inverted WhatsApp greeting).
- Ship All Upgraded Capabilities: Implement structured HTML product cards, individual product pages, instant Hebrew/SKU search, faceted category filtering, persistent B2B Quote Cart (סל הצעת מחיר), native IS 5568 AA accessibility + built-in accessibility toolbar, full 301 redirect map from legacy Duda URLs, and complete analytics/lead connectivity.
- Never Hardcode Unverified Secrets: Load SMTP/Resend keys, GTM/GA4/Meta Pixel IDs, Turnstile keys, and webhook URLs strictly from environment variables (.env.local).
- Enforce Strict Quality Gates: TypeScript strict: true, zero ESLint errors, zero axe-core critical/serious accessibility violations, and Lighthouse targets >= 95 on Performance, Accessibility, Best Practices, and SEO.

## 2. Three-Run Sequential Audit & Comparative Findings
The current live site (https://www.malka-levi.co.il/, built on the Duda platform by Codnet) was audited in 3 sequential, independent inspection runs to verify architecture, catalog behavior, connectivity, and accessibility without blind spots.
### 2.1 Comparison Matrix: Run 1 vs. Run 2 vs. Run 3
| Audit Dimension | Run 1 (Homepage & Macro Structure) | Run 2 (Internal Pages, Catalog & Routing) | Run 3 (Connectivity, Lightbox, Keyboard & Form QA) | Final Verified Conclusion & Delta |
| --- | --- | --- | --- | --- |
| Platform & Hosting | Identified Duda CDN (irp.cdn-website.com) + Codnet footer credit. | Confirmed uniform Duda template across all 8 category pages. | Verified Codnet credit links (codenet.co.il + /קידום-אורגני.html). | Legacy Duda brochure site; migration requires exact 301 redirects. |
| Site Map & Page Count | Found 10 top-nav links + 3 top-utility links (דף הבית, קצת עלינו, צור קשר). | Discovered קצת עלינו (/#ABOUT) and צור קשר (/#CALL) are homepage anchors, NOT standalone pages. Total site = 9 pages (Home + 8 categories). | Confirmed consistent header/footer across Home and internal category pages. | Delta (Run 1 → Run 2): Site has 9 actual routes, not 11. Upgrade adds dedicated /about, /contact, /quote, /accessibility, /privacy-policy, /terms, and /product/[slug]. |
| Homepage vs. Nav Consistency | Spotted צידניות present in top nav but missing from 8-card homepage gallery; noticed separate cards for מוצרים אלקטרוניים and מוצרי USB. | Critical Bug Confirmed: Homepage card "מוצרים אלקטרוניים" routes to /שונות instead of /מוצרי-usb! "מוצרי USB" routes to /מוצרי-usb. | Re-confirmed active nav indicator works on category pages. | Delta (Run 1 → Run 2): Exposed broken UX/IA mapping. New site must align all 8+ categories 1:1 between nav and homepage grid. |
| Catalog Architecture | Noted absence of search bar and quote cart in header. | Counted 178 total images across 8 categories. Confirmed catalog is a flat 4-column photo gallery with zero HTML titles, SKUs, descriptions, prices, filters, or product pages. | Opened lightbox (HP0042 בולט in /בקבוקים-וכוסות): confirmed zero HTML caption under image, English share menu (Share on Facebook, Tweet, Pin it, Download image), and working Esc close. | Delta (Run 2 → Run 3): Product data is trapped inside raster images (invisible to Google & screen readers), and search snippets index generic "Button" text. Full structured catalog upgrade is mandatory. |
| Accessibility (IS 5568 / WCAG 2.1 AA) | Confirmed zero accessibility widget and zero הצהרת נגישות link in footer. | Confirmed zero accessibility controls on all 8 internal category pages. | Tested live Tab navigation: zero "Skip to content" link (focus jumps straight to phone link); visible black focus outline exists; form error messages appear in English and cause layout shift. | Delta (Run 1 → Run 3): Severe legal exposure under Israeli Equal Rights for Persons with Disabilities Regulations (IS 5568 AA). Requires full code-level AA compliance + native toolbar + statement page. |
| Connectivity & WhatsApp | Found floating green WhatsApp button (bottom-right), header/contact/footer phone & email, and 3 footer icons (FB, WA, Mail). | Confirmed floating WhatsApp persists on all internal pages; no per-product WhatsApp CTA exists. | Extracted exact href targets: FB points to facebook.com/profile.php?id=100094109111665; footer WA has no pre-filled text; floating WA pre-fills inverted business greeting: "ברוכים הבאים למלכה מוצרי פרסום, איך אפשר לעזור?". | Delta (Run 1 → Run 3): Uncovered inverted WhatsApp copy bug and verified exact tel:0528505065 and mailto:malka_cp@bezeqint.net links across all 3 zones. |
| Contact Form & Legal Compliance | Mapped 5 fields (שם מלא, טלפון, אימייל, אני מעוניינ/ת ב..., איך אוכל לעזור?) and noted zero consent checkboxes and zero privacy policy/terms links. | Confirmed no dedicated /contact page (anchor /#CALL only). | Tested empty form submission: only שם מלא is required (טלפון and אימייל are optional!); validation error displays in English ("This field is required") with layout shift. | Delta (Run 1 → Run 3): Leads can submit without phone or email, and the form lacks Israeli Privacy Protection Law (Amendment 13) disclosure/consent. |

### 2.2 Complete Current-Site Route & Content Inventory (Verified in Run 2)
| # | Top Nav Label | Legacy URL Path | Current Page H1 | Verified Image Count | Legacy Homepage Card Label |
| --- | --- | --- | --- | --- | --- |
| 0 | דף הבית | / | (Missing H1 in Hero) | — | — |
| 1 | אביזרי משרד | /אביזרי-שולחן | אביזרי משרד ושולחן ממותגים | 22 | אביזרי משרד |
| 2 | טקסטיל | /חולצות-וכובעים | מוצרי טקסטיל | 30 | חולצות וכובעים |
| 3 | בקבוקים וכוסות | /בקבוקים-וכוסות | בקבוקים וכוסות ממותגים לעסקים | 12 | בקבוקים וכוסות |
| 4 | מוצרי חשמל / USB | /מוצרי-usb | מוצרי USB ואלקטרוניקה ממותגים | 43 | מוצרי USB |
| 5 | מחזיקי מפתחות | /מחזיקי-מפתחות | מחזיקי מפתחות ממותגים לעסקים | 6 | מחזיקי מפתחות |
| 6 | תיקים ומזוודות | /תיקים-ומזוודות | תיקים ומזוודות ממותגים לעסקים | 32 | תיקים ומזוודות |
| 7 | צידניות | /צידניות | צידניות ממותגות לעסקים | 8 | (Missing from homepage!) |
| 8 | שונות | /שונות | עוד מוצרי פרסום ומתנות ממותגות | 25 | שונות + (broken "מוצרים אלקטרוניים" card) |
| — | קצת עלינו | /#ABOUT | — | — | Anchor scroll on / |
| — | צור קשר | /#CALL | — | — | Anchor scroll on / |
| Total | 8 Categories | 9 Live Pages | — | 178 | 8 Cards (1 duplicated target, 1 missing) |

### 2.3 Prioritized Defect Register to Fix in the Upgraded Build
| Priority | Defect ID | Observed Issue on Current Site | Required Fix in Upgraded Build |
| --- | --- | --- | --- |
| P0 (Legal) | ACC-01 | Zero IS 5568 accessibility statement, zero accessibility toolbar, zero skip-to-content link, unlabelled "Button" elements, text locked inside product images. | Full semantic WCAG 2.1 AA / IS 5568 codebase + built-in native accessibility toolbar + /accessibility statement page. |
| P0 (Legal) | LEG-01 | Zero privacy policy, zero terms of use, zero Amendment 13 consent/disclosure on lead forms. | Add /privacy-policy, /terms, cookie consent banner, and form privacy disclosure + consent checkbox. |
| P0 (Conversion) | FRM-01 | Contact form only requires שם מלא (allows leads without phone/email) and prints English "This field is required". | Enforce fullName + (phone OR email) via Zod, display clear Hebrew inline errors with aria-describedby, zero CLS. |
| P0 (Conversion) | CAT-01 | Flat image gallery with no product names, SKUs, search, filters, product pages, or quote cart. | Structured Product Catalog + Instant Search + Faceted Filters + Product Detail Pages + Persistent B2B Quote Cart (סל הצעת מחיר). |
| P1 (UX/IA) | NAV-01 | Homepage card "מוצרים אלקטרוניים" links to /שונות; "צידניות" missing from homepage grid. | Align homepage grid 1:1 with all 8 core categories (+ optional seasonal B2B collections). |
| P1 (UX) | WA-01 | Floating WhatsApp button pre-fills business-side greeting ("ברוכים הבאים...") instead of customer inquiry text. | Fix pre-filled text to customer-perspective Hebrew inquiry + inject dynamic product/SKU context on product pages. |
| P1 (SEO) | SEO-01 | Hero lacks H1 & CTA; product details trapped in JPGs; no JSON-LD schema (LocalBusiness, Product, BreadcrumbList). | Add H1 + dual CTAs in Hero; render full HTML product metadata; implement full JSON-LD schema + dynamic sitemap + 301 redirects. |
| P2 (UX) | LBX-01 | Lightbox share menu is in English (Tweet, Pin it) and lacks product captions or quote CTA. | Build accessible Hebrew lightbox with caption, SKU, "הוסף להצעת מחיר", and localized share (WhatsApp, Copy Link, Email). |

## 3. Recommended Tech Stack & Repository Architecture
### 3.1 Production Tech Stack
| Layer | Technology | Rationale |
| --- | --- | --- |
| Framework | Next.js 15+ (App Router) + React 19 + TypeScript (strict: true) | SSR/SSG for instant SEO indexing of Hebrew product pages, built-in next/image (WebP/AVIF), native sitemap.ts/robots.ts, API Route Handlers, and native redirects() for legacy URL migration. |
| Styling | Tailwind CSS v4 (logical RTL properties: ms-, me-, ps-, pe-, start-, end-, text-start) | Clean design tokens, zero RTL layout bugs, fast responsive builds, effortless high-contrast/accessibility CSS overrides. |
| Icons & UI Primitives | Lucide React + Radix UI (Dialog, Sheet, Accordion, Select, Popover) | Radix provides built-in WAI-ARIA roles, focus trapping, Esc dismissal, and keyboard arrow navigation out of the box. |
| Catalog Data Layer | Modular Data Provider (Phase 1: Typed JSON/TS catalog + MDX or SQLite/Supabase PostgreSQL; Phase 2: Headless CMS like Sanity/Strapi or Admin Panel) | Allows immediate zero-friction launch with all 178+ products while cleanly scaling to 2,000+ supplier SKUs (Zeus, Comfort, Kraus, Wave2, etc.). |
| Search | Fuse.js (client-side fuzzy Hebrew + SKU search for <1,500 SKUs) or Meilisearch (if >1,500 SKUs) | Instant zero-latency Hebrew prefix/typo-tolerant search by product name, SKU, category, or branding method. |
| Forms & Validation | React Hook Form + Zod (shared client/server schemas) | Strict Israeli phone (05X/0X) & email validation, localized Hebrew error messages, zero layout shift. |
| Lead & Email Delivery | Resend (or SMTP/Nodemailer) + Optional Webhook (Make/Zapier/Google Sheets CRM) | Reliable delivery to malka_cp@bezeqint.net with customer auto-reply and structured quote table attachment. |
| Anti-Spam | Cloudflare Turnstile (invisible mode) + Honeypot field + IP Rate Limiting | Blocks bots without harming accessibility or conversion. |
| Testing & QA | Playwright + @axe-core/playwright + Vitest | Automated E2E verification of quote cart, forms, 301 redirects, and IS 5568 / WCAG 2.1 AA compliance. |

### 3.2 Repository Directory Structure
malka-levi-web/
├── next.config.ts                  # Image domains, security headers, 301 legacy redirects
├── public/
│   ├── brand/
│   │   ├── ml-logo-full.svg        # Official uncropped ML mark + Hebrew logotype
│   │   ├── ml-logo-mark.svg        # Square two-tone purple ML mark only
│   │   └── ml-logo-white.svg       # Monochrome white knockout for dark surfaces
│   └── images/                     # Local fallback assets & hero photography
├── src/
│   ├── app/
│   │   ├── layout.tsx              # <html lang="he" dir="rtl">, Heebo font, A11y init script, Header/Footer/Floating widgets
│   │   ├── globals.css             # Brand tokens, A11y contrast/font/cursor override classes
│   │   ├── page.tsx                # Homepage (Hero, 8+ Categories, Featured, Branding Methods, About, Contact)
│   │   ├── catalog/
│   │   │   ├── page.tsx            # Full catalog with search & filters
│   │   │   └── [category]/page.tsx # Category page with filters, sort, SEO copy & FAQ
│   │   ├── product/
│   │   │   └── [slug]/page.tsx     # Dedicated Product Detail Page (PDP) + JSON-LD Product
│   │   ├── quote/page.tsx          # Full B2B Quote Cart review & submission page
│   │   ├── about/page.tsx          # Dedicated About & Branding Capabilities page
│   │   ├── contact/page.tsx        # Dedicated Contact page with map/Waze + form
│   │   ├── accessibility/page.tsx  # Mandatory IS 5568 Accessibility Statement (הצהרת נגישות)
│   │   ├── privacy-policy/page.tsx # Israeli Privacy Protection Law (Amendment 13) Policy
│   │   ├── terms/page.tsx          # Terms of Use & B2B Order Policy (תקנון)
│   │   ├── sitemap.ts              # Dynamic XML sitemap
│   │   ├── robots.ts               # Dynamic robots.txt
│   │   ├── not-found.tsx           # Branded Hebrew 404 with search & category links
│   │   └── api/
│   │       ├── contact/route.ts    # Contact form submission API
│   │       └── quote/route.ts      # Multi-item B2B quote + optional logo upload API
│   ├── components/
│   │   ├── layout/                 # Header, MobileNavDrawer, Footer, Breadcrumbs
│   │   ├── catalog/                # CategoryGrid, ProductCard, ProductLightbox, FilterBar, SearchModal
│   │   ├── quote/                  # QuoteCartDrawer, QuoteCartButton, AddToQuoteControl
│   │   ├── forms/                  # ContactForm, QuoteSubmissionForm, LogoUploader
│   │   ├── accessibility/          # SkipToContent, AccessibilityToolbar, A11yProvider
│   │   ├── connectivity/           # FloatingWhatsApp, CookieConsentBanner, AnalyticsScripts
│   │   └── seo/                    # JsonLd (LocalBusiness, Product, Breadcrumb, FAQ)
│   ├── data/
│   │   ├── site-config.ts          # Business contact info, social URLs, nav items
│   │   ├── categories.ts           # All 8 core categories + optional seasonal collections
│   │   └── products.ts             # Structured product catalog (migrated from 178+ items)
│   ├── lib/
│   │   ├── schemas.ts              # Zod validation schemas (Hebrew error messages)
│   │   ├── whatsapp.ts             # Dynamic WhatsApp URL builder (general, product, quote cart)
│   │   ├── analytics.ts            # Typed GTM/GA4/Meta Pixel event dispatcher
│   │   └── email.ts                # Transactional email templates (Hebrew RTL HTML)
│   └── types/
│       └── index.ts                # Core TypeScript interfaces
└── tests/
├── e2e/                        # Playwright E2E + Redirects + Form validation tests
└── a11y/                       # axe-core WCAG 2.1 AA automated audit suite


## 4. Design System & Visual Parity Specification
### 4.1 Brand Logo Rules (Strict Parity)
- Use the official two-tone purple square ML mark paired with "מלכה לוי - מוצרי פרסום" in bold Hebrew sans-serif.
- Preserve the full uncropped silhouette (never crop the left stroke of M or right edge of L, never recreate with generic system fonts).
- Provide vector .svg (or high-DPI @2x PNG) for crisp rendering across Retina displays (fixing the low-sharpness Hero logo observed in Run 1).
### 4.2 Color Palette & WCAG 2.1 AA Contrast Matrix
| Token Name | Hex Value | Usage | Contrast Verification |
| --- | --- | --- | --- |
| --color-brand-primary | #4A1D6E | Primary buttons, dark footer bar, active states, headings | 11.4:1 on #FFFFFF (AAA) |
| --color-brand-primary-hover | #361252 | Primary button hover/focus | 14.2:1 on #FFFFFF (AAA) |
| --color-brand-secondary | #6E3B96 | Main category navigation bar (upgraded slightly darker than legacy lilac for AA text contrast) | 7.1:1 with #FFFFFF text (AAA) |
| --color-brand-surface | #F6F2FA | About section background, footer top band, subtle highlights | 15.8:1 with #1A1625 ink (AAA) |
| --color-brand-border | #E3D9EC | Card borders, dividers, input borders | Subtle structural separation |
| --color-bg-page | #FFFFFF | Main page canvas & product cards | Clean studio-catalog feel |
| --color-text-primary | #1A1625 | Body text, product titles | 17.6:1 on #FFFFFF (AAA) |
| --color-text-muted | #524B5E | Secondary metadata, SKUs, helper text | 7.9:1 on #FFFFFF (AAA) |
| --color-whatsapp | #128C7E / #25D366 | Floating WhatsApp icon (#25D366 icon bg with dark/accessible contrast label; #0F7A6D for text buttons) | 5.1:1 for text CTA (#0F7A6D + #FFFFFF) |
| --color-error | #B91C1C | Form validation errors (Hebrew) | 6.5:1 on #FFFFFF (AA+) |
| --color-success | #15803D | Form & quote cart confirmations | 5.1:1 on #FFFFFF (AA) |
| --color-focus-ring | #1D4ED8 / #4A1D6E | :focus-visible 3px solid outline with 2px offset | High visibility on light & dark surfaces |

### 4.3 Typography & RTL Layout
- Font Family: Heebo (weights 400, 500, 600, 700, 800) loaded via next/font/google with subsets: ["hebrew", "latin"] and display: "swap".
- Type Scale:
- H1: clamp(2rem, 3.5vw, 3rem) (Bold 800, line-height 1.2)
- H2: clamp(1.5rem, 2.5vw, 2.125rem) (Bold 700, line-height 1.25)
- H3: 1.25rem (SemiBold 600, line-height 1.35)
- Body: 1rem (16px minimum floor, line-height 1.6)
- Small / SKU: 0.875rem (14px minimum, line-height 1.5)
- RTL Enforcement: <html lang="he" dir="rtl">. All directional icons (arrows ← pointing left for "forward/next" in Hebrew) must follow RTL semantics. All CSS margins/paddings must use logical properties (margin-inline-start, padding-inline-end).

## 5. Information Architecture, Routing & Legacy 301 Redirects
### 5.1 New Route Map
| Route | Page Title Pattern (<title>) | Rendering | Purpose |
| --- | --- | --- | --- |
| / | מלכה לוי - מוצרי פרסום, מתנות לעסקים ובגדי עבודה ממותגים | SSG / ISR | High-converting B2B landing page & category hub |
| /catalog | קטלוג מוצרי פרסום ומתנות ממותגות \| מלכה לוי | SSR / ISR | All products with search & multi-facet filters |
| /catalog/[category] | {category.seoTitle} \| מלכה לוי מוצרי פרסום | SSG / ISR | Dedicated category page with filters, product grid & FAQ |
| /product/[slug] | {product.name} ({product.sku}) \| מלכה לוי מוצרי פרסום | SSG / ISR | Full product detail page with specs, branding options & quote CTA |
| /quote | סל הצעת מחיר \| מלכה לוי מוצרי פרסום | CSR / SSR | Review selected products, quantities, upload logo & submit quote |
| /about | אודות מלכה לוי - מוצרי פרסום ומיתוג לעסקים | SSG | 20+ years story, branding methods, Rishon LeZion showroom/office |
| /contact | צור קשר לקבלת הצעת מחיר \| מלכה לוי מוצרי פרסום | SSG | Contact form, direct phone/WhatsApp/email, Waze/Google Maps link |
| /accessibility | הצהרת נגישות \| מלכה לוי מוצרי פרסום | SSG | Mandatory IS 5568 Level AA accessibility statement |
| /privacy-policy | מדיניות פרטיות \| מלכה לוי מוצרי פרסום | SSG | Israeli Privacy Protection Law (Amendment 13) policy |
| /terms | תקנון ותנאי שימוש \| מלכה לוי מוצרי פרסום | SSG | Site terms, B2B quote/order terms, IP notice |

### 5.2 Mandatory 301 Redirect Table (next.config.ts)
Preserve 100% of existing Google Search equity by mapping every legacy Duda URL (both percent-encoded and decoded forms):

| Legacy Duda Path | HTTP Status | New Target Path |
| --- | --- | --- |
| /אביזרי-שולחן | 301 | /catalog/office-accessories |
| /חולצות-וכובעים | 301 | /catalog/textile-workwear |
| /בקבוקים-וכוסות | 301 | /catalog/bottles-mugs |
| /מוצרי-usb | 301 | /catalog/usb-electronics |
| /מחזיקי-מפתחות | 301 | /catalog/keychains |
| /תיקים-ומזוודות | 301 | /catalog/bags-luggage |
| /צידניות | 301 | /catalog/coolers |
| /שונות | 301 | /catalog/misc-gifts |

## 6. Page-by-Page & Feature Functional Specifications
### 6.1 Global Sticky Header (2-Tier Upgraded Parity)
- Tier 1 — Utility Bar (White background, 48px–56px height):
- Right (Start): Official ML Logo linking to / (aria-label="מלכה לוי - מוצרי פרסום, מעבר לדף הבית").
- Center: Secondary links (דף הבית, אודות, צור קשר) + Instant Search Bar (input with role="search", placeholder "חיפוש מוצר או מק״ט (לדוגמה: בקבוק תרמי, פולו, HP0042)...", keyboard shortcut /).
- Left (End): Clickable phone 052-8505065 (tel:+972528505065), email malka_cp@bezeqint.net, and Quote Cart Button (סל הצעת מחיר) with live counter badge (aria-live="polite").
- Tier 2 — Main Category Bar (Purple #6E3B96, White text, 48px height):
- Displays all 8 core categories in RTL order:
- אביזרי משרד
- טקסטיל ובגדי עבודה
- בקבוקים וכוסות
- מוצרי חשמל / USB
- מחזיקי מפתחות
- תיקים ומזוודות
- צידניות
- שונות ומתנות
- Active category receives aria-current="page" and a crisp 3px bottom white indicator bar.
- Mobile (< 1024px): Single compact sticky bar containing Logo, Search icon button, Quote Cart icon with badge, Phone icon (tel:), and Hamburger Menu button opening a full-height accessible RTL Sheet drawer containing all categories and utility links.
### 6.2 Homepage (/) Sections (Top to Bottom)
- Upgraded Hero Section:
- Full-width clean branded showcase background (high-res modern corporate gifts & branded desk items flat-lay with subtle dark purple gradient overlay for text legibility).
- H1: מוצרי פרסום, מתנות לעסקים ובגדי עבודה ממותגים
- Subtitle: למעלה מ-20 שנות ניסיון במיתוג אישי לחברות, ארגונים ועסקים בישראל — הדפסה, חריטת לייזר ורקמה באיכות גבוהה ואספקה מהירה.
- Primary CTA: לצפייה בקטלוג המוצרים ← (links to /catalog).
- Secondary CTA: קבלת הצעת מחיר בוואטסאפ (opens WhatsApp with fixed customer message) or בקשת הצעת מחיר (scrolls to #contact-section).
- Trust Bar (4 compact KPI/value badges): 20+ שנות ניסיון | מיתוג והתאמה אישית | שירות אישי לעסקים | משלוחים לכל הארץ.
- Categories Grid ("המוצרים שלנו"):
- Clean 4-column desktop / 2-column mobile grid displaying all 8 core categories (fixing the missing צידניות card and broken מוצרים אלקטרוניים link).
- Each card shows: studio product image (aspect-square, object-contain, zero edge cropping), category title (H3), live product count badge (e.g., 43 מוצרים), and hover elevation.
- Optional secondary row of B2B Use-Case Collections: מתנות לחגים, ערכות קליטה לעובדים (Welcome Kit), מוצרים לכנסים ותערוכות, בגדי עבודה ממותגים.
- Popular / Featured Products Carousel or Grid ("מוצרים מובילים למיתוג"):
- 8 curated best-selling B2B items rendered with the full ProductCard component (direct "הוסף להצעת מחיר" from homepage).
- Branding Methods Section ("שיטות המיתוג שלנו"):
- 4 concise cards explaining capabilities: חריטת לייזר (מתכת/בקבוקים/עטים), רקמה ממוחשבת (חולצות פולו/כובעים/מעילים), הדפסת משי ו-DTF (טקסטיל ותיקים), הטבעה ודפוס UV (מחברות עור/מוצרי שולחן).
- About Section (#about, soft lavender #F6F2FA):
- Retains the warm, personal tone of the legacy site while adding B2B credibility (experience, personal guidance from concept to delivery, Rishon LeZion base serving all of Israel) + CTA קראו עוד עלינו ← (/about).
- Lead & Contact Section (#contact, white card on light surface):
- 2-column RTL split: Right column displays contact info (052-8505065, malka_cp@bezeqint.net, יהודה הלוי 70 / ת.ד. 2385 מיקוד 75123, ראשון לציון, direct Waze/Google Maps navigation button); Left column renders the upgraded ContactForm (Section 6.6).
### 6.3 Category Pages (/catalog/[category])
- Breadcrumb Navigation: דף הבית > קטלוג > {שם הקטגוריה} (with BreadcrumbList JSON-LD).
- Category Header: Unique H1, short 2-line B2B intro paragraph, total item count.
- Filter & Sort Bar (Sticky below header on desktop, collapsible drawer on mobile):
- Search within category
- Filter by: שיטת מיתוג (הדפסה / חריטה / רקמה / הטבעה), צבע (swatches), כמות מינימום (MOQ), שימוש/אירוע (כנסים, חגים, עובדים, שטח)
- Sort by: מומלצים, חדש בקטלוג, לפי שם (א-ת), לפי מק"ט
- Structured Product Grid (4 columns desktop, 2 columns tablet/mobile):
- Replaces legacy unlabelled photo grid. Every ProductCard contains:
- Clean next/image with descriptive Hebrew alt + quick-zoom lightbox trigger button (aria-label="הגדלת תמונה של {name}").
- Product Name (H2/H3) linking to /product/[slug].
- SKU Badge (e.g., מק"ט: HP0042).
- Branding method tags (e.g., חריטת לייזר, הדפסה) + מינימום הזמנה (e.g., מ-50 יח').
- Primary Action: הוסף להצעת מחיר (toggles quantity stepper if already in quote cart).
- Secondary Action: Compact WhatsApp icon button linking directly to wa.me with pre-filled product name + SKU.
- Category SEO & FAQ Block (Bottom): Collapsible Radix Accordion with 3–4 B2B FAQs per category (minimum order, branding turnaround time, logo file formats, nationwide delivery) + FAQPage JSON-LD.
### 6.4 Product Detail Page (/product/[slug]) & Accessible Lightbox
- Product Gallery + Lightbox:
- Multi-image gallery with thumbnail strip and click-to-zoom Accessible Hebrew Lightbox (Radix Dialog):
- Full keyboard support (Esc closes, ArrowLeft/ArrowRight navigates RTL, focus trapped inside modal and restored to trigger on close).
- Displays product name + SKU caption below image.
- Localized Hebrew Share menu: שיתוף בוואטסאפ, העתקת קישור (with toast confirmation), שיתוף במייל (eliminating legacy English Tweet / Pin it).
- Product Details Panel:
- H1 product name, SKU, category link, short description, color options, specifications table (חומר, מידות/נפח, שיטות מיתוג מומלצות, כמות מינימום, זמן אספקה משוער).
- Quantity input (pre-filled with MOQ, e.g., 50, 100, 250) + optional branding notes input.
- Primary CTA: הוסף לסל הצעת מחיר.
- Secondary CTA: בקשת הצעת מחיר מהירה בוואטסאפ (pre-fills exact product name, SKU, and selected quantity!).
- Related Products Strip: 4 related items from the same category.
### 6.5 B2B Quote Cart System (סל הצעת מחיר — Major Upgrade)
Because promotional products are priced by quantity tiers and branding complexity, a Quote Cart (RFQ) converts significantly better than either no cart or a rigid B2C credit-card checkout:

- State Persistence: Stored in localStorage (ml_quote_cart_v1) via React Context / Zustand, synced across tabs.
- Slide-Over Drawer (QuoteCartDrawer): Accessible from the header badge on every page. Lists each item with thumbnail, name, SKU, editable quantity stepper, remove button, and two clear actions:
- המשך לשליחת בקשה להצעת מחיר → navigates to /quote (or expands inline form inside drawer).
- שליחת הרשימה בוואטסאפ → generates a clean, formatted Hebrew WhatsApp message listing every item, SKU, and quantity!
- Dedicated /quote Page:
- Displays full editable item table.
- B2B Customer Form: Full Name (required), Company Name (optional), Phone (required OR Email required), Email, Target Delivery Date (optional date picker), Logo Upload (optional drag-and-drop: .svg, .pdf, .ai, .eps, .png, .jpg, max 10MB), Notes, Privacy Policy Consent checkbox (required).
- On submit (POST /api/quote): sends formatted RTL HTML email to malka_cp@bezeqint.net (with logo attachment/link), sends confirmation email to customer (if email provided), logs conversion event to GA4/GTM, clears cart, and displays a clear Hebrew confirmation screen with quote reference number + instant WhatsApp follow-up button.
### 6.6 Contact Form Specification (ContactForm)
Fixes all defects found in Run 3 (FRM-01):

- Fields:
- שם מלא (fullName) — Required, min 2 chars, marked visually with * and aria-required="true".
- שם חברה / ארגון (companyName) — Optional (high value for B2B qualification).
- טלפון (phone) — Required (Israeli format regex ^0(5\d|[23489])\d{7}$ after stripping spaces/hyphens).
- אימייל (email) — Optional (validated if provided) — or allow Phone OR Email with clear helper text.
- תחום עניין (interestCategory) — Dropdown select (מוצרי פרסום כללי, טקסטיל ובגדי עבודה, מתנות לחגים, בקבוקים וכוסות, תיקים וצידניות, מוצרי משרד / USB, כנסים ותערוכות, אחר).
- איך נוכל לעזור? (message) — Textarea (quantity, target date, branding details).
- אישור מדיניות פרטיות (privacyConsent) — Required checkbox: "אני מאשר/ת את מדיניות הפרטיות ומסכים/ה ליצירת קשר בנוגע לפנייתי" (linking to /privacy-policy).
- Validation & Accessibility:
- All error messages strictly in Hebrew (e.g., "נא להזין שם מלא", "נא להזין מספר טלפון ישראלי תקין", "יש לאשר את מדיניות הפרטיות").
- Reserve fixed error slot height (min-h-[20px]) below inputs so validation never triggers layout shift (CLS = 0).
- Disable submit button during submission with accessible spinner (aria-busy="true").

## 7. Complete Accessibility Engineering Specification (IS 5568 / WCAG 2.1 AA)
Compliance with Israeli Equal Rights for Persons with Disabilities Regulations (Service Accessibility), 2013 — Standard IS 5568 (Level AA) requires both native code-level accessibility (primary) and user-facing accessibility tools + legal statement.
### 7.1 Code-Level Native Accessibility (Mandatory Baseline)
| Requirement | WCAG 2.1 Criterion | Concrete Engineering Implementation |
| --- | --- | --- |
| Document Language & Direction | 3.1.1 (A) | <html lang="he" dir="rtl"> on every page. |
| Skip to Main Content | 2.4.1 (A) | First focusable element in <body>: <a href="#main-content" className="sr-only focus:not-sr-only ...">דלג לתוכן הראשי</a>. Must appear visibly at top-right on first Tab press. |
| Landmarks & Headings | 1.3.1, 2.4.6 (AA) | Exactly one <header>, <main id="main-content">, <footer>, and labeled <nav aria-label="תפריט ראשי">. Strictly one <h1> per page; no skipped heading levels (h1 → h2 → h3). |
| Zero Generic Labels | 2.4.4, 4.1.2 (A) | Eliminate all generic "Button" text. Every icon-only button (Search, Cart, Close, WhatsApp, Zoom) MUST have a descriptive Hebrew aria-label. |
| Image Alt Text | 1.1.1 (A) | Every product/category image has descriptive Hebrew alt (e.g., "בקבוק תרמי ממותג נירוסטה 500 מ״ל דגם HP0042"). Decorative SVGs/icons MUST have aria-hidden="true". |
| Keyboard Operability & Focus | 2.1.1, 2.1.2, 2.4.7 (AA) | 100% of interactive controls operable via keyboard (Tab, Shift+Tab, Enter, Space, Esc, Arrows). Custom :focus-visible ring (outline: 3px solid var(--color-focus-ring); outline-offset: 2px;) never removed (outline: none strictly prohibited without replacement). |
| Modal / Drawer / Lightbox Focus | 2.4.3 (A) | Use Radix UI primitives to enforce focus trapping inside open modals/drawers/lightboxes, Esc dismissal, aria-modal="true", aria-labelledby, and focus return to the invoking element on close. |
| Accessible Forms & Errors | 3.3.1, 3.3.2, 3.3.3 (AA) | Every <input>/<select>/<textarea> paired with <label htmlFor>. Required fields marked with aria-required="true". Errors linked via aria-invalid="true" + aria-describedby="field-error" and announced via role="alert". |
| Reflow, Zoom & Motion | 1.4.4, 1.4.10, 2.3.3 (AA) | Zero horizontal scroll at 320px width and 200% browser zoom. Respect @media (prefers-reduced-motion: reduce) globally. |
| Live Regions | 4.1.3 (AA) | Cart badge updates, search result counts, and form success/error messages announced via aria-live="polite" / role="status". |

### 7.2 Built-In Native Accessibility Toolbar (AccessibilityToolbar)
Build a 100% native, zero-subscription, lightweight React accessibility toolbar (no bloated third-party overlays that hurt Core Web Vitals or introduce privacy trackers):

- Trigger Placement: Floating button fixed at bottom-left (inset-inline-end: 20px; bottom: 20px; — opposite the bottom-right WhatsApp button so zero overlap occurs). High-contrast deep purple #4A1D6E circle (48px × 48px minimum touch target) with standard universal accessibility icon + aria-label="פתיחת תפריט נגישות (Alt+A)" + aria-expanded.
- Keyboard Shortcut: Alt + A toggles the toolbar panel open/closed from anywhere on the site.
- Required Toolbar Controls (all toggleable independently & persisted in localStorage key ml_a11y_prefs):
- הגדלת טקסט / הקטנת טקסט: Scales root html font-size cleanly (100%, 112.5%, 125%, 137.5%, 150%).
- ניגודיות גבוהה (High Contrast): Forces #000000 background, #FFFFFF text, #FFFF00 links/accents.
- ניגודיות הפוכה / מצב כהה (Dark Mode): Clean dark palette with AA+ contrast.
- גווני אפור (Monochrome): Applies filter: grayscale(100%) to page wrapper (excluding toolbar itself).
- הדגשת קישורים וכפתורים (Highlight Links): Adds high-visibility underline and border to all <a> and <button> elements.
- פונט קריא (Readable Font): Forces uniform clean sans-serif with increased letter/word spacing (letter-spacing: 0.04em; line-height: 1.8;).
- עצירת אנימציות (Stop Animations): Disables all CSS transitions, animations, and smooth scrolling.
- סמן גדול (Big Cursor): Switches cursor to enlarged high-contrast dark/light SVG cursor.
- סרגל קריאה (Reading Guide): Horizontal translucent focus band following vertical mouse movement.
- איפוס הגדרות נגישות (Reset All): Clears all active modes and localStorage entry.
- קישור ישיר להצהרת נגישות: Links directly to /accessibility.
- Zero-FOUC Hydration: Inject a tiny synchronous inline <script> in layout.tsx <head> that reads localStorage.getItem('ml_a11y_prefs') and applies data attributes (data-a11y-contrast, data-a11y-font-scale, etc.) to <html> before first paint.
### 7.3 Mandatory Accessibility Statement Page (/accessibility)
Must include all statutory sections required by Israeli IS 5568:

- Commitment statement to equal access for people with disabilities.
- Compliance standard declaration: תקן ישראלי ת"י 5568 (המבוסס על WCAG 2.1 רמה AA).
- List of implemented site accessibility adjustments (keyboard navigation, screen reader semantics, contrast, alt text, forms, built-in accessibility toolbar).
- Tested browsers & assistive technologies (Chrome, Firefox, Safari, Edge; NVDA, VoiceOver).
- Physical business accessibility arrangements (note regarding showroom/office visits by prior coordination at יהודה הלוי 70, ראשון לציון + full remote digital/phone/WhatsApp service).
- Accessibility Coordinator Details (רכז/ת נגישות):
- Name: [שם רכז/ת הנגישות — להשלמה לפני עלייה לאוויר]
- Phone: 052-8505065
- Email: malka_cp@bezeqint.net
- Last update date (תאריך עדכון אחרון של ההצהרה).

## 8. All Connectivity, Integrations & Lead Pipeline Specification
### 8.1 Direct Communication Channels (Fixed & Upgraded)
| Channel | Implementation Spec | Exact Target / Format |
| --- | --- | --- |
| Floating WhatsApp (All Pages) | Fixed bottom-right (inset-inline-start: 20px; bottom: 20px;), 56px circle, accessible tooltip & aria-label="פנייה מהירה בוואטסאפ". Fixes legacy inverted greeting! | https://wa.me/972528505065?text={encodeURIComponent("שלום, הגעתי דרך האתר של מלכה לוי ואשמח לקבל הצעת מחיר למוצרי פרסום.")} |
| Product-Level WhatsApp CTA | Available on every ProductCard and /product/[slug]. Injects exact product name, SKU, and selected quantity. | https://wa.me/972528505065?text={encodeURIComponent(\שלום, אשמח להצעת מחיר עבור: ${product.name} (מק"ט: ${product.sku}), כמות משוערת: ${qty} יח'.`)}` |
| Quote Cart WhatsApp Export | Available inside QuoteCartDrawer and /quote. Formats bulleted list of all items + SKUs + quantities. | Dynamically generated via src/lib/whatsapp.ts |
| Phone (tel:) | Header, Contact section, /contact, Footer, Mobile sticky bar. | tel:+972528505065 (displayed formatted as 052-8505065) |
| Email (mailto:) | Header, Contact section, /contact, Footer. | mailto:malka_cp@bezeqint.net?subject={encodeURIComponent("פנייה מהאתר - בקשה להצעת מחיר")} |
| Navigation / Maps | Contact section & /contact page (יהודה הלוי 70, ראשון לציון). | Direct Waze link (https://waze.com/ul?q=יהודה+הלוי+70+ראשון+לציון) + Google Maps link (avoid heavy embedded map iframe unless lazy-loaded). |

### 8.2 Social Media & External Profiles
- Facebook: Unify the legacy footer link (https://www.facebook.com/profile.php?id=100094109111665) with the official vanity page (https://www.facebook.com/malkalevi.marketing) — store in site-config.ts so it is updated in one place. Always open external links with target="_blank" rel="noopener noreferrer" and Hebrew screen-reader hint (נפתח בחלון חדש).
- Google Business Profile: Link from /contact and include in LocalBusiness JSON-LD sameAs.
- Optional Future Social Slots: Config-driven optional keys for instagramUrl, linkedinUrl, youtubeUrl (rendered only when non-empty in site-config.ts).
### 8.3 Lead Capture API & CRM Webhook Pipeline
- POST /api/contact & POST /api/quote:
- Verify Cloudflare Turnstile token + hidden honeypot field (website_url must be empty).
- Enforce in-memory / Upstash Redis IP rate limit (e.g., max 5 requests per 10 minutes per IP).
- Validate payload with Zod (src/lib/schemas.ts); for /api/quote, validate optional logo file (allowed MIME types: image/png, image/jpeg, image/svg+xml, application/pdf; max 10MB; sanitize filename).
- Send structured RTL Hebrew HTML email to process.env.LEADS_TO_EMAIL (malka_cp@bezeqint.net) via Resend/SMTP, including lead metadata (source page URL, UTM parameters, timestamp).
- Send polite Hebrew auto-confirmation email to customer if email was provided.
- Fire optional asynchronous JSON webhook to process.env.CRM_WEBHOOK_URL (compatible with Google Sheets / Make / Zapier / CRM) so every website lead is automatically logged.
### 8.4 Analytics, Tagging & Privacy Consent
- Google Tag Manager (NEXT_PUBLIC_GTM_ID) & GA4 (NEXT_PUBLIC_GA4_ID) + Meta Pixel (NEXT_PUBLIC_META_PIXEL_ID):
- Loaded conditionally via next/script (strategy="afterInteractive") respecting user cookie consent choices (Consent Mode v2 defaults: analytics_storage: 'denied', ad_storage: 'denied' until accepted, or strictly necessary mode).
- Mandatory Custom Conversion Events (src/lib/analytics.ts):
- whatsapp_click (params: location: 'floating' | 'product' | 'quote_cart' | 'footer', sku?)
- phone_click (params: location: 'header' | 'contact' | 'footer' | 'mobile_bar')
- email_click (params: location)
- add_to_quote (params: sku, product_name, category, quantity)
- quote_submit (params: item_count, total_units, has_logo_file)
- contact_submit (params: interest_category)
- catalog_search (params: search_term, results_count)
### 8.5 Technical SEO & Structured Data (JSON-LD)
- Dynamic robots.ts: Allow all public pages, disallow /api/, reference https://www.malka-levi.co.il/sitemap.xml.
- Dynamic sitemap.ts: Auto-generates <url> entries for /, /catalog, all /catalog/[category], all /product/[slug], /about, /contact, /accessibility, /privacy-policy, /terms with lastModified.
- JSON-LD Schemas (src/components/seo/JsonLd.tsx):
- LocalBusiness / Organization on / (name, URL, logo, telephone +972-52-850-5065, email, address יהודה הלוי 70, ראשון לציון, areaServed: "IL", sameAs: [Facebook]).
- ItemList + BreadcrumbList + FAQPage on /catalog/[category].
- Product (name, sku, image, description, brand, category, offers with availability: InStock / BusinessFunction: Sell) + BreadcrumbList on /product/[slug].
- Open Graph & Twitter Cards: Every page generates dynamic Hebrew og:title, og:description, og:image (1200×630), og:locale="he_IL", and canonical URL.

## 9. Core TypeScript Data Models (src/types/index.ts)
export type BrandingMethod =
| "laser_engraving"   // חריטת לייזר
| "screen_print"      // הדפסת משי
| "dtf_print"         // הדפסת DTF / צבע מלא
| "embroidery"        // רקמה ממוחשבת
| "blind_debossing"   // הטבעה עיוורת
| "uv_print"          // הדפסת UV
| "pad_print";        // הדפסת טמפון

export interface Category {
id: string;
slug: string;                // e.g., "bottles-mugs"
legacyPath: string;          // e.g., "/בקבוקים-וכוסות"
nameHe: string;              // e.g., "בקבוקים וכוסות"
h1He: string;                // e.g., "בקבוקים וכוסות ממותגים לעסקים"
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
slug: string;                // e.g., "thermal-bottle-bolt-hp0042"
sku: string;                 // e.g., "HP0042"
nameHe: string;              // e.g., "בקבוק תרמי בולט 500 מ״ל"
categorySlug: string;
shortDescriptionHe: string;
descriptionHe: string;
images: Array<{
url: string;
altHe: string;
isPrimary?: boolean;
}>;
colors: Array<{ nameHe: string; hex: string }>;
brandingMethods: BrandingMethod[];
minOrderQty: number;         // MOQ, e.g., 50
leadTimeDaysHe: string;      // e.g., "5-10 ימי עסקים"
specs: Record<string, string>; // e.g., { "נפח": "500 מ״ל", "חומר": "נירוסטה 304" }
tags: string[];              // e.g., ["חגים", "כנסים", "ערכות קליטה"]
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


## 10. Security, Privacy & Performance Configuration
### 10.1 Required HTTP Security Headers (next.config.ts)
- Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
- X-Content-Type-Options: nosniff
- X-Frame-Options: SAMEORIGIN
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), microphone=(), geolocation=()
- Content-Security-Policy: Strict allowlist for 'self', Google Fonts, GTM/GA4, Meta Pixel, Cloudflare Turnstile, and image CDN.
### 10.2 Israeli Privacy Protection Law (Amendment 13) Compliance
- Dedicated /privacy-policy detailing: data controller identity (Malka Levi Promotional Products), exact fields collected (name, company, phone, email, inquiry details, uploaded logos), purpose (providing B2B quotes & service), retention & security, third-party processors (email/hosting/analytics), and user rights (access, correction, deletion via malka_cp@bezeqint.net).
- Lightweight, accessible Cookie Consent Banner (role="dialog", keyboard navigable) allowing "אישור הכל" or "עוגיות הכרחיות בלבד".
- Explicit privacy consent checkbox on both ContactForm and QuoteSubmissionForm.
### 10.3 Core Web Vitals Targets
- LCP: < 2.0s (Hero image uses priority, sizes="100vw", WebP/AVIF).
- INP: < 150ms (Server Components by default; minimal client JS).
- CLS: < 0.05 (Explicit width/height or aspect-square on all images; reserved error slots on forms).

## 11. Phased Implementation Plan & Acceptance Criteria
### Phase 1: Foundation, Design System & RTL Shell
- Scaffold Next.js 15 + TypeScript + Tailwind v4 with <html lang="he" dir="rtl"> and Heebo font.
- Implement brand tokens (globals.css), 2-tier sticky Header, MobileNavDrawer, Footer (with legal bar), and 301 legacy redirects in next.config.ts.
- Acceptance: Zero RTL overflow at 375px, 768px, and 1440px; all 8 legacy Duda URLs return HTTP 301 to their new /catalog/* paths.
### Phase 2: Structured Catalog, Search, PDP & B2B Quote Cart
- Create categories.ts (all 8 categories) and structured products.ts schema (migrating and structuring the 178+ products with real Hebrew titles, SKUs, and branding methods).
- Build Homepage (/), Category pages (/catalog/[category]) with filters/sort, Product Detail Pages (/product/[slug]) with Hebrew Lightbox, Instant Search, and persistent QuoteCartDrawer + /quote.
- Acceptance: User can search by Hebrew keyword or SKU, filter a category, open lightbox and close via Esc, add 2+ products to Quote Cart, refresh browser (cart persists), and generate a formatted WhatsApp quote summary.
### Phase 3: IS 5568 Accessibility & Legal Compliance
- Implement SkipToContent, full keyboard navigation, ARIA landmarks/labels, zero-FOUC AccessibilityToolbar (all 10 controls), /accessibility, /privacy-policy, /terms, and CookieConsentBanner.
- Acceptance: @axe-core/playwright returns 0 critical and 0 serious violations across /, /catalog/*, /product/*, /quote, /contact, and /accessibility. First Tab press reveals "דלג לתוכן הראשי".
### Phase 4: Connectivity, Forms, SEO & QA Sign-Off
- Wire POST /api/contact and POST /api/quote (Zod + Turnstile + Resend/SMTP + optional CRM webhook), FloatingWhatsApp with fixed customer-perspective Hebrew message, GTM/GA4/Meta Pixel events, dynamic sitemap.ts/robots.ts, and JSON-LD schemas.
- Acceptance: Submitting empty contact form shows Hebrew errors with zero layout shift and blocks submission until שם מלא, valid Israeli טלפון, and privacyConsent are filled. Lighthouse Mobile & Desktop scores >= 95 across Performance, Accessibility, Best Practices, and SEO.
