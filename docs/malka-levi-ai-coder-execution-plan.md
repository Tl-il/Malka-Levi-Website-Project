# Malka Levi Website — AI Coder Execution Plan & Master Progress Checklist
Project: malka-levi-web (https://www.malka-levi.co.il/)
Approved Design Direction: Option 1 Signature Edition (Crisp commercial white canvas, Malka Levi two-tone purple #4A1D6E / #7A49A5, signature diagonal geometry derived from the official ML logo, real studio product photography, mobile-first compact header + sticky mobile action bar, ZERO generic AI-slop templates).
Architecture: Next.js 15+ (App Router, TypeScript strict) + Tailwind CSS v4 (RTL logical properties) + Supabase (PostgreSQL + Storage + Auth) + Built-in Hebrew RTL Admin CMS & Mini-CRM (/admin) + Resend Email + Cloudflare Turnstile.
Compliance: Israeli Standard IS 5568 / WCAG 2.1 Level AA + Israeli Privacy Protection Law (Amendment 13).

## AI Coding Agent Operating Rules
- Execute Sequentially by Phase: Complete every checkbox (- [ ] → - [x]) in Phase N and pass its Phase Gate before starting Phase N+1.
- Never Invent Business Data: Use ONLY the verified Malka Levi business constants in Section 1 below.
- Anti-AI-Slop Design Guardrails (Mandatory):
- NO glowing purple-to-blue gradient Heroes or floating glassmorphic KPI cards.
- NO generic Lucide icons inside rounded colored squares as substitutes for product photos.
- NO English UI labels anywhere on public pages (Button, This field is required, Tweet, Pin it, SPECIMEN). Every label, error, tooltip, and aria-label MUST be natural Israeli Hebrew.
- Preserve the official uncropped ML two-tone purple logo silhouette at all times.
- Mobile-First & Accessibility-First: Every interactive element must meet >= 44×44px touch target size, >= 4.5:1 text contrast, full keyboard navigation, and zero horizontal overflow at 375px.

## 1. Verified Malka Levi Master Constants (src/data/site-config.ts)
| Field | Verified Value |
| --- | --- |
| Business Name | מלכה לוי - מוצרי פרסום ומיתוג |
| Domain | https://www.malka-levi.co.il |
| Phone (Display / Link) | 052-8505065 / tel:+972528505065 |
| WhatsApp Target | https://wa.me/972528505065 |
| WhatsApp Default Customer Text | שלום מלכה לוי, הגעתי דרך האתר ואשמח לקבל הצעת מחיר למוצרי פרסום. |
| Email | malka_cp@bezeqint.net |
| Physical / Postal Address | יהודה הלוי 70 / ת.ד. 2385 מיקוד 75123, ראשון לציון |
| Facebook Page | https://www.facebook.com/malkalevi.marketing |
| Core Experience | 20+ שנות ניסיון במיתוג לעסקים, ארגונים, ועדי עובדים וקבלנים בכל הארץ |
| Accessibility Coordinator Name | [להשלמה לפני עלייה לאוויר] |

### Legacy Duda URLs → Mandatory HTTP 301 Redirects
| Legacy Hebrew Path | New Canonical Path | Category Name (Hebrew) | Legacy Count |
| --- | --- | --- | --- |
| /אביזרי-שולחן | /catalog/office-accessories | אביזרי משרד | 22 |
| /חולצות-וכובעים | /catalog/textile-workwear | טקסטיל ובגדי עבודה | 30 |
| /בקבוקים-וכוסות | /catalog/bottles-mugs | בקבוקים וכוסות | 12 |
| /מוצרי-usb | /catalog/usb-electronics | מוצרי חשמל / USB | 43 |
| /מחזיקי-מפתחות | /catalog/keychains | מחזיקי מפתחות | 6 |
| /תיקים-ומזוודות | /catalog/bags-luggage | תיקים ומזוודות | 32 |
| /צידניות | /catalog/coolers | צידניות | 8 |
| /שונות | /catalog/misc-gifts | שונות ומתנות | 25 |

## Phase 1: Project Initialization, Repository & Environment Baseline
- [x] 1.1 Initialize Next.js 15+ project with TypeScript (strict: true), App Router, Tailwind CSS v4, and ESLint.
- [x] 1.2 Install core dependencies: lucide-react, @radix-ui/react-dialog, @radix-ui/react-accordion, zod, react-hook-form, @hookform/resolvers, fuse.js, @supabase/supabase-js, @supabase/ssr, resend, sharp.
- [x] 1.3 Create .env.example documenting all required secrets (never commit .env.local):
- NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
- RESEND_API_KEY, LEADS_TO_EMAIL=malka_cp@bezeqint.net
- NEXT_PUBLIC_TURNSTILE_SITE_KEY, TURNSTILE_SECRET_KEY
- NEXT_PUBLIC_GTM_ID, NEXT_PUBLIC_GA4_ID, NEXT_PUBLIC_META_PIXEL_ID
- CRM_WEBHOOK_URL (optional Google Sheets / Make / Zapier sync)
- [x] 1.4 Configure next.config.ts with:
- All 8 legacy Hebrew Duda 301 redirects (both decoded and percent-encoded variants).
- images.remotePatterns for Supabase Storage and approved CDN domains, formats: ['image/avif', 'image/webp'].
- Full security headers (see Phase 8).
- [x] 1.5 Create src/data/site-config.ts and src/types/index.ts with all verified Malka Levi constants and TypeScript interfaces.

Phase 1 Gate: npm run build succeeds with zero TypeScript/ESLint errors; curl -I /צידניות returns 301 → /catalog/coolers.

## Phase 2: Option 1 Signature Design System & Mobile-First RTL Shell
- [x] 2.1 Configure src/app/layout.tsx with <html lang="he" dir="rtl">, Google Fonts Rubik (headings) + Heebo (body) via next/font/google (subsets: ['hebrew', 'latin']), and zero-FOUC inline accessibility init script.
- [x] 2.2 Define brand CSS variables in src/app/globals.css: --ml-purple: #4A1D6E, --ml-purple-dark: #351252, --ml-lilac: #7A49A5, --ml-soft: #F7F4FA, --ml-ink: #171321, plus .ml-brand-bar (two-tone diagonal split echoing the official ML logo) and .ml-diagonal-frame (desktop only).
- [x] 2.3 Build Desktop 2-Tier Sticky Header (src/components/layout/Header.tsx):
- Tier 1 (white): Official uncropped ML logo, live instant search input, utility links (שיטות מיתוג, אודות, צור קשר), clickable 052-8505065, Quote Cart button with live badge.
- Tier 2 (.ml-brand-bar): All 8 categories with active indicator (aria-current="page").
- [x] 2.4 Build Mobile-First Compact Header + Hamburger Drawer (src/components/layout/MobileNavDrawer.tsx):
- Single-row compact top bar (56px height) on < 1024px: Logo, expandable Search button, Quote Cart badge, Hamburger trigger (44×44px).
- Full-height accessible RTL slide-out drawer with all 8 categories, utility links, phone, and WhatsApp.
- [x] 2.5 Build Sticky Mobile Bottom Action Bar (src/components/layout/MobileBottomBar.tsx):
- Visible only on < 768px (fixed bottom-0 inset-x-0 z-40): 3 equal thumb-friendly actions (התקשר | וואטסאפ | סל הצעה) with proper bottom padding on <body> and raised clearance for floating Accessibility button.
- [x] 2.6 Build Global Footer (src/components/layout/Footer.tsx):
- Logo, 052-8505065, malka_cp@bezeqint.net, יהודה הלוי 70 / ת.ד. 2385, ראשון לציון, Facebook & WhatsApp icons, and mandatory legal links (הצהרת נגישות, מדיניות פרטיות, תקנון ותנאי שימוש).

Phase 2 Gate: Zero horizontal scroll at 375px, 768px, and 1440px; official ML logo uncropped; all touch targets >= 44×44px.

## Phase 3: Database, Embedded Hebrew CMS & Mini-CRM (/admin)
- [x] 3.1 Create Supabase PostgreSQL schema (supabase/migrations/001_initial.sql):
- categories (id, slug, legacy_path, name_he, h1_he, seo_title, seo_description, intro_he, cover_image_url, display_order, faqs_json)
- products (id, sku unique, slug unique, name_he, category_id FK, short_desc_he, full_desc_he, images_json, colors_json, branding_methods, min_order_qty, lead_time_he, specs_json, audience_tags, is_featured, is_active, created_at, updated_at)
- leads (id, type ['contact'|'quote'], full_name, company_name, phone, email, message, items_json, logo_file_path, status ['new'|'in_progress'|'quoted'|'won'|'archived'], source_url, utm_json, created_at)
- site_settings (key, value_json — editable phone, WhatsApp message, holiday banner toggle, accessibility coordinator name)
- [x] 3.2 Create Supabase Storage buckets:
- catalog-images (public read, admin-only write, max 5MB, WebP/JPEG/PNG only).
- customer-logos (private bucket, server-signed upload via API, admin-only signed URL read, max 10MB, SVG/PDF/PNG/JPEG only).
- [x] 3.3 Build Protected Hebrew RTL CMS Dashboard (/admin):
- /admin/login: Email + Password + optional MFA login via Supabase Auth.
- /admin/products: Full CRUD table (search by SKU/name, filter by category, toggle is_active / is_featured, drag-and-drop image upload to catalog-images, edit specs/MOQ/branding methods).
- /admin/products/import: Bulk CSV / Excel Importer to batch-import supplier catalogs (Zeus, Comfort, Kraus, Wave2) with SKU deduplication and validation preview.
- /admin/categories: Edit category SEO titles, H1, cover photos, display order, and FAQs.
- /admin/leads: Mini-CRM Inbox displaying all contact & quote requests, requested SKUs/quantities, downloadable customer logo files (via short-lived signed URLs), status pipeline (חדש → בטיפול → נשלחה הצעה → נסגר), and 1-click WhatsApp reply button.
- /admin/settings: Edit business contact details, seasonal announcement banner, and accessibility coordinator name without code deployments.
- [x] 3.4 Write seed script (scripts/seed-catalog.ts) populating all 8 categories and migrating the 178 existing Malka Levi products with structured Hebrew titles and SKUs.

Phase 3 Gate: Admin can log into /admin, add/edit a product with an image, see it live on the storefront via ISR revalidation (revalidateTag('catalog')), and view a submitted test lead in /admin/leads.

## Phase 4: Homepage (/ — Option 1 Signature Edition)
- [x] 4.1 Build Asymmetric Real-Photo Split Hero:
- Right column: Clean white surface, clear H1 (מוצרי פרסום ומתנות ממותגות שמייצגים את העסק שלך בכבוד), concise B2B subtitle, dual CTAs (לצפייה בקטלוג המוצרים ← + הצעת מחיר מהירה בוואטסאפ), inline trust checklist (178+ מוצרים, אישור גרפי לפני ייצור, משלוחים לכל הארץ).
- Left column: Real high-res studio Hero photo with .ml-diagonal-frame + floating real-product spotlight card.
- [x] 4.2 Build Interactive 2-Click B2B Audience Matcher Bar (למי אתם מזמינים היום?):
- Pills: הכל, עובדים ורווחה, לקוחות וחגים, כנסים ותערוכות, צוותי שטח ועבודה — clicking filters featured catalog or navigates to /catalog?audience=....
- [x] 4.3 Build All 8 Real-Photo Categories Grid (המוצרים שלנו):
- Displays all 8 categories (fixing legacy missing צידניות card and broken מוצרים אלקטרוניים link) with real photos (object-contain), live product counts from DB, and links to /catalog/[category].
- [x] 4.4 Build Featured Products Strip (מוצרים מובילים למיתוג): 8 structured ProductCard items with real photos, color dots, SKU, MOQ, quick-view lightbox, and direct + הוסף להצעה.
- [x] 4.5 Build Interactive Branding Methods Showcase (איך הלוגו שלכם ייראה על המוצר?):
- 4 interactive tabs (חריטת לייזר, רקמה ממוחשבת, הדפסת משי ו-DTF, דפוס UV והטבעה) with real product photography and material suitability guidance.
- [x] 4.6 Build About & Contact Section with official logo, Rishon LeZion details, Waze/Maps link, and upgraded ContactForm.

Phase 4 Gate: Hero LCP < 2.0s; all 8 categories clickable and accurate; zero broken images; zero English UI strings.

## Phase 5: Structured Catalog, Instant Search, PDP & Hebrew Lightbox
- [x] 5.1 Build Full Catalog (/catalog) & Category Pages (/catalog/[category]):
- Breadcrumbs (דף הבית > קטלוג > {קטגוריה}), unique H1, category intro, sticky filter bar (branding method, audience, MOQ, sort), paginated/load-more product grid, and bottom SEO FAQ accordion.
- [x] 5.2 Build Instant Hebrew & SKU Search (SearchModal / Header Input):
- Powered by Fuse.js (or Postgres pg_trgm ILIKE) matching Hebrew product names, SKUs (HP0042), materials, and branding methods with keyboard navigation (ArrowDown/Enter/Esc).
- [x] 5.3 Build Product Detail Page (/product/[slug]):
- Multi-image studio gallery, H1 product name, SKU badge, color swatches, specifications table, quantity stepper (default = MOQ), branding method selector, + הוסף לסל הצעת מחיר, בקש הצעה בוואטסאפ (pre-filled with product name, SKU, and selected quantity), and 4 related products.
- [x] 5.4 Build Accessible Hebrew Lightbox (ProductLightbox.tsx using Radix Dialog):
- Keyboard Esc close, ArrowLeft/ArrowRight RTL image cycling, focus trap & restoration, product title + SKU caption, and localized Hebrew Share options (וואטסאפ, העתקת קישור, מייל).

Phase 5 Gate: Searching "HP0042" or "צידנית" returns exact matches in < 150ms; Lightbox closes via Esc and restores focus to the triggering product card.

## Phase 6: B2B Quote Cart (סל הצעת מחיר) & Lead Connectivity Pipeline
- [x] 6.1 Build Persistent Quote Cart Store (src/context/QuoteCartContext.tsx):
- Persists items, quantities, selected colors, and notes in localStorage (ml_quote_cart_v1) with try/catch safety.
- [x] 6.2 Build Slide-Over QuoteCartDrawer.tsx & Dedicated /quote Page:
- Editable quantity steppers, item removal, optional Customer Logo Upload (.svg, .pdf, .png, .jpg, max 10MB), B2B contact fields, Privacy Consent checkbox, and dual submission options:
- Submit to Business Email + Mini-CRM (POST /api/quote).
- Send Formatted Product List via WhatsApp (src/lib/whatsapp.ts generating clean Hebrew bulleted SKU + quantity list to 972528505065).
- [x] 6.3 Build Contact Form (ContactForm.tsx) & POST /api/contact:
- Shared Zod schema enforcing fullName (min 2 chars), valid Israeli phone (^0(5\d|[23489])\d{7}$), optional email/companyName, and required privacyConsent: true.
- Fixed-height error slots (min-h-[18px]) with Hebrew errors and aria-describedby (zero CLS).
- [x] 6.4 Build Email & CRM Webhook Dispatcher (src/lib/email.ts):
- Sends formatted RTL Hebrew HTML lead email to malka_cp@bezeqint.net (including UTM params & source URL).
- Sends polite Hebrew auto-confirmation to customer (if email provided).
- Optionally fires async JSON payload to CRM_WEBHOOK_URL.
- [x] 6.5 Build Floating WhatsApp Button (FloatingWhatsApp.tsx):
- Bottom-right on desktop (bottom-5 right-5), hidden on mobile when MobileBottomBar is active to prevent clutter. Uses corrected customer-perspective Hebrew greeting.

Phase 6 Gate: Empty contact form blocks submit with Hebrew errors and zero layout shift; valid quote submission saves to leads table, sends email, and appears in /admin/leads.

## Phase 7: Full Accessibility (IS 5568 / WCAG 2.1 AA) & Legal Compliance
- [x] 7.1 Implement Skip-to-Content Link (SkipToContent.tsx) as first focusable element in <body> (דלג לתוכן הראשי → #main-content).
- [x] 7.2 Verify strict semantic HTML across all pages: single <h1>, no skipped heading levels, labeled <nav>, <main>, <footer>, descriptive Hebrew alt on all product images, aria-hidden="true" on decorative icons, visible :focus-visible ring everywhere.
- [x] 7.3 Build Native IS 5568 Accessibility Toolbar (AccessibilityToolbar.tsx):
- Floating trigger on bottom-left (cleared above mobile bottom bar on < 768px), shortcut Alt+A.
- Controls: Font scaling (100%–150%), High Contrast, Dark Mode, Monochrome, Highlight Links/Buttons, Readable Font, Stop Animations, Big Cursor, Reading Guide, Reset All, Direct link to /accessibility.
- Persists preferences in localStorage (ml_a11y_prefs) with zero-FOUC <head> script.
- [x] 7.4 Create Mandatory Legal Pages:
- /accessibility: Full Israeli IS 5568 AA accessibility statement (compliance level, assistive tech tested, physical accessibility note for יהודה הלוי 70, ראשון לציון, coordinator block, last updated date).
- /privacy-policy: Israeli Privacy Protection Law (Amendment 13) policy covering lead forms, logo uploads, analytics cookies, retention, and deletion requests via malka_cp@bezeqint.net.
- /terms: B2B site terms, quote validity, branding approval before production, and IP notice.
- [x] 7.5 Build Accessible Cookie Consent Banner (CookieConsentBanner.tsx) wired to Google Consent Mode v2 (analytics_storage / ad_storage).

Phase 7 Gate: @axe-core/playwright returns 0 critical and 0 serious violations across all routes; keyboard-only user can navigate, search, add to quote cart, and submit form without a mouse.

## Phase 8: Security Hardening (OWASP + Amendment 13)
- [x] 8.1 HTTP Security Headers (next.config.ts):
- Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
- X-Content-Type-Options: nosniff
- X-Frame-Options: SAMEORIGIN
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), microphone=(), geolocation=()
- Strict Content-Security-Policy allowlisting 'self', Google Fonts, Supabase, Turnstile, GTM/GA4, and Meta Pixel.
- [x] 8.2 Database Row-Level Security (RLS) in Supabase:
- products, categories, site_settings: SELECT allowed for anon (active items only); INSERT/UPDATE/DELETE restricted strictly to authenticated admin role.
- leads: INSERT via server-side API only (Service Role); SELECT/UPDATE/DELETE restricted strictly to authenticated admin role (anon has ZERO read access to leads!).
- [x] 8.3 Admin Route Protection (src/middleware.ts):
- Intercept all /admin/* (except /admin/login) and /api/admin/* routes; verify valid Supabase session + admin allowlist email; enforce HttpOnly, Secure, SameSite=Lax cookies.
- [x] 8.4 API Abuse & Anti-Spam Protection:
- Cloudflare Turnstile server-side verification + hidden honeypot field on /api/contact and /api/quote.
- IP Rate Limiting (5 requests / 10 min per IP on lead endpoints; 5 attempts / 15 min on /admin/login).
- Strict Zod input validation & HTML escaping in email templates (prevents XSS/email header injection).
- [x] 8.5 Secure File Upload Validation (Customer Logos):
- Enforce max size 10MB, validate actual file magic bytes (not just file extension), reject executable scripts/active HTML, sanitize SVG uploads (strip <script> / on* event attributes), rename files to random UUIDs in private customer-logos bucket.
- [x] 8.6 Backups & Monitoring:
- Enable automated daily Supabase database backups + uptime/error alerting (Sentry or Vercel/Cloudflare alerts).

Phase 8 Gate: Unauthenticated request to /admin redirects to /admin/login; anon Supabase key cannot read leads table; uploading a .exe or .js renamed to .png is rejected with HTTP 400.

## Phase 9: SEO, Analytics, Automated QA & Go-Live Checklist
- [x] 9.1 Implement dynamic src/app/sitemap.ts (all categories, active products, legal pages) and src/app/robots.ts (disallow /admin/, /api/).
- [x] 9.2 Inject validated JSON-LD Schemas: LocalBusiness on /, ItemList + BreadcrumbList + FAQPage on /catalog/[category], Product + BreadcrumbList on /product/[slug].
- [x] 9.3 Wire GTM / GA4 / Meta Pixel custom events (whatsapp_click, phone_click, add_to_quote, quote_submit, contact_submit, catalog_search) respecting Consent Mode v2.
- [x] 9.4 Run full Automated QA Suite:
- Playwright E2E tests: 8 legacy 301 redirects, search, filters, quote cart persistence, contact validation, admin login + product CRUD.
- @axe-core/playwright WCAG 2.1 AA audit on Desktop & Mobile viewports.
- Lighthouse audit: target >= 95 on Performance, Accessibility, Best Practices, and SEO.
- 9.5 Pre-Launch Human Sign-Off:
- Fill real Accessibility Coordinator name in /admin/settings.
- Verify DNS cutover (www.malka-levi.co.il + SSL certificate), submit new sitemap.xml in Google Search Console, and send 1 live test quote + 1 live test WhatsApp to 052-8505065 / malka_cp@bezeqint.net.
