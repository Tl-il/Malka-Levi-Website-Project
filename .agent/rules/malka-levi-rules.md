---
trigger: always_on
description: Permanent workspace engineering, design, accessibility, and security rules for the Malka Levi promotional products website (malka-levi.co.il).
---

# Malka Levi Website — Permanent Antigravity Workspace Rules

## 1. Source of Truth
- Always read and follow `docs/malka-levi-ai-coder-execution-plan.md` (master phase checklist), `docs/malka-levi-website-td.md` (technical design), and `docs/malka-levi-option-1-signature.html` (approved visual reference).
- Execute **one Phase at a time**. Update checkboxes (`- [ ]` → `- [x]`) in `docs/malka-levi-ai-coder-execution-plan.md` only after verifying each task and passing the Phase Gate.

## 2. Verified Business Constants (Never Invent or Alter)
- **Business Name:** מלכה לוי - מוצרי פרסום ומיתוג
- **Domain:** `https://www.malka-levi.co.il`
- **Phone / WhatsApp:** `052-8505065` (`tel:+972528505065` / `https://wa.me/972528505065`)
- **Email:** `malka_cp@bezeqint.net`
- **Address:** `יהודה הלוי 70 / ת.ד. 2385 מיקוד 75123, ראשון לציון`
- **Facebook:** `https://www.facebook.com/malkalevi.marketing`
- **Default WhatsApp Message (Customer Perspective):** `שלום מלכה לוי, הגעתי דרך האתר ואשמח לקבל הצעת מחיר למוצרי פרסום.`

## 3. Language, RTL & Copywriting
- `<html lang="he" dir="rtl">` on every page (storefront and `/admin` CMS).
- Use CSS logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`).
- **Zero English UI leaks** on public pages (`Button`, `This field is required`, `Tweet`, `Pin it`, `Submit`). All buttons, form validation errors, lightbox labels, tooltips, and `aria-label` attributes MUST be natural Israeli Hebrew.

## 4. Option 1 Signature Design Guardrails (Anti-AI-Slop)
- Crisp white commercial canvas (`#FFFFFF` / `#FAFAFC`) with Malka Levi purple (`#4A1D6E`) and lilac (`#7A49A5`) accents.
- Echo the two-tone diagonal split of the official `ML` logo in the category bar, footer bar, and desktop Hero photo cut.
- **Strictly Prohibited:**
  - Generic glowing purple-to-blue gradient Heroes or floating glassmorphic KPI tiles.
  - Lucide icons inside colored rounded boxes used as substitutes for product photos.
  - Hand-drawn geometric SVG product placeholders in production.
  - Cropping, distorting, or recreating the official `ML` logo with generic fonts.
- Typography: `Rubik` (headings) + `Heebo` (body) via `next/font/google` (`hebrew` subset).

## 5. Mobile-First Requirements
- Compact single-row mobile header (`< 1024px`) with expandable search, Quote Cart badge, and accessible RTL hamburger drawer.
- Sticky mobile bottom action bar (`< 768px`) with 3 equal buttons (`התקשר` | `וואטסאפ` | `סל הצעה`), with clear bottom clearance for content and the floating Accessibility button.
- Minimum `44×44px` touch targets; zero horizontal overflow at `375px`.

## 6. Accessibility (IS 5568 / WCAG 2.1 Level AA)
- First focusable element in `<body>` MUST be a visible-on-focus `דלג לתוכן הראשי` skip link targeting `#main-content`.
- Exactly one `<h1>` per page; no skipped heading levels; descriptive Hebrew `alt` on all images; `aria-hidden="true"` on decorative icons.
- Never remove `:focus-visible` outlines. Enforce focus trap and `Esc` close on all modals, drawers, and the Hebrew Lightbox.
- Maintain `>= 4.5:1` text contrast, native built-in IS 5568 Accessibility Toolbar (`Alt+A`), and statutory `/accessibility` statement page.

## 7. Security & Privacy (OWASP + Israeli Privacy Amendment 13)
- Never commit secrets or `.env.local`. Never expose `SUPABASE_SERVICE_ROLE_KEY` to client code.
- Enforce Supabase Row-Level Security (RLS): `leads` table and `customer-logos` bucket MUST have zero `anon` read access.
- Protect all `/admin/*` (except `/admin/login`) and `/api/admin/*` routes via `src/middleware.ts`.
- Validate all API inputs server-side with Zod; enforce Cloudflare Turnstile + honeypot + IP rate limiting on `/api/contact` and `/api/quote`.
- Validate uploaded customer logos by actual file magic bytes + `10MB` limit + SVG script sanitization; store in private bucket with UUID filenames.
- Enforce required privacy consent checkbox on all lead forms and ship `/privacy-policy`, `/terms`, and Cookie Consent Banner (Consent Mode v2).
