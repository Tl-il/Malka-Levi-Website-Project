import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { getEnvVar } from "./env";
import { LEGACY_CATEGORIES, SITE_CONFIG } from "@/data/site-config";
import { PRODUCTS } from "@/data/catalog";

async function getSql(): Promise<NeonQueryFunction<false, false> | null> {
  const url = (await getEnvVar("DATABASE_URL"))?.trim();
  if (!url) return null;
  return neon(url);
}

export async function checkNeonHealth(): Promise<{ connected: boolean; error?: string }> {
  try {
    const sql = await getSql();
    if (!sql) return { connected: false, error: "DATABASE_URL לא מוגדר" };
    await sql`SELECT 1`;
    return { connected: true };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "שגיאת חיבור ל-Neon",
    };
  }
}

/* ── Site Settings ──────────────────────────────────────────────────────── */

export interface SiteSettingsRecord {
  id: string;
  site_name: string;
  phone: string;
  whatsapp_number: string;
  email: string;
  address: string;
  facebook_url: string;
  default_whatsapp_msg: string;
  hours: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta_label: string;
  updated_at?: string;
}

async function ensureSettingsTable(sql: NeonQueryFunction<false, false>) {
  await sql`
    CREATE TABLE IF NOT EXISTS admin_settings (
      id TEXT PRIMARY KEY DEFAULT 'default',
      site_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      whatsapp_number TEXT NOT NULL,
      email TEXT NOT NULL,
      address TEXT NOT NULL,
      facebook_url TEXT NOT NULL,
      default_whatsapp_msg TEXT NOT NULL,
      hours TEXT NOT NULL DEFAULT 'א׳-ה׳ 09:00-18:00',
      hero_title TEXT NOT NULL DEFAULT 'מוצרי פרסום ומיתוג לעסקים',
      hero_subtitle TEXT NOT NULL DEFAULT 'מבחר רחב של מוצרי קידום מכירות ומתנות ממותגות עם לוגו החברה',
      hero_cta_label TEXT NOT NULL DEFAULT 'לקטלוג המוצרים',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`ALTER TABLE admin_settings ADD COLUMN IF NOT EXISTS hours TEXT NOT NULL DEFAULT 'א׳-ה׳ 09:00-18:00'`;
  await sql`ALTER TABLE admin_settings ADD COLUMN IF NOT EXISTS hero_title TEXT NOT NULL DEFAULT 'מוצרי פרסום ומיתוג לעסקים'`;
  await sql`ALTER TABLE admin_settings ADD COLUMN IF NOT EXISTS hero_subtitle TEXT NOT NULL DEFAULT 'מבחר רחב של מוצרי קידום מכירות ומתנות ממותגות עם לוגו החברה'`;
  await sql`ALTER TABLE admin_settings ADD COLUMN IF NOT EXISTS hero_cta_label TEXT NOT NULL DEFAULT 'לקטלוג המוצרים'`;
}

export async function getSiteSettingsFromNeon(): Promise<SiteSettingsRecord> {
  const defaults: SiteSettingsRecord = {
    id: "default",
    site_name: SITE_CONFIG.businessNameHe,
    phone: SITE_CONFIG.phoneDisplay,
    whatsapp_number: SITE_CONFIG.whatsappNumber,
    email: SITE_CONFIG.email,
    address: SITE_CONFIG.addressHe,
    facebook_url: SITE_CONFIG.facebookUrl,
    default_whatsapp_msg: "שלום מלכה לוי, הגעתי דרך האתר ואשמח לקבל הצעת מחיר למוצרי פרסום.",
    hours: "א׳-ה׳ 09:00-18:00",
    hero_title: "מוצרי פרסום ומיתוג לעסקים",
    hero_subtitle: "מבחר רחב של מוצרי קידום מכירות ומתנות ממותגות עם לוגו החברה",
    hero_cta_label: "לקטלוג המוצרים",
  };
  const sql = await getSql();
  if (!sql) return defaults;
  await ensureSettingsTable(sql);
  const rows = await sql`SELECT * FROM admin_settings WHERE id = 'default' LIMIT 1`;
  if (rows.length === 0) return defaults;
  return rows[0] as SiteSettingsRecord;
}

export async function upsertSiteSettingsInNeon(
  input: Omit<SiteSettingsRecord, "id" | "updated_at">
): Promise<SiteSettingsRecord> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureSettingsTable(sql);
  const rows = await sql`
    INSERT INTO admin_settings (
      id, site_name, phone, whatsapp_number, email, address, facebook_url, default_whatsapp_msg,
      hours, hero_title, hero_subtitle, hero_cta_label, updated_at
    ) VALUES (
      'default',
      ${input.site_name},
      ${input.phone},
      ${input.whatsapp_number},
      ${input.email},
      ${input.address},
      ${input.facebook_url},
      ${input.default_whatsapp_msg},
      ${input.hours || "א׳-ה׳ 09:00-18:00"},
      ${input.hero_title || "מוצרי פרסום ומיתוג לעסקים"},
      ${input.hero_subtitle || ""},
      ${input.hero_cta_label || "לקטלוג המוצרים"},
      NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
      site_name = EXCLUDED.site_name,
      phone = EXCLUDED.phone,
      whatsapp_number = EXCLUDED.whatsapp_number,
      email = EXCLUDED.email,
      address = EXCLUDED.address,
      facebook_url = EXCLUDED.facebook_url,
      default_whatsapp_msg = EXCLUDED.default_whatsapp_msg,
      hours = EXCLUDED.hours,
      hero_title = EXCLUDED.hero_title,
      hero_subtitle = EXCLUDED.hero_subtitle,
      hero_cta_label = EXCLUDED.hero_cta_label,
      updated_at = NOW()
    RETURNING *
  `;
  return rows[0] as SiteSettingsRecord;
}

/* ── Categories ─────────────────────────────────────────────────────────── */

export interface AdminCategoryRecord {
  id: string;
  slug: string;
  name_he: string;
  h1_he: string;
  seo_title: string;
  seo_description: string;
  intro_he: string;
  cover_image?: string;
  is_active?: boolean;
  display_order: number;
}

async function ensureCategoriesTable(sql: NeonQueryFunction<false, false>) {
  await sql`
    CREATE TABLE IF NOT EXISTS admin_categories (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug TEXT UNIQUE NOT NULL,
      name_he TEXT NOT NULL,
      h1_he TEXT NOT NULL DEFAULT '',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      intro_he TEXT NOT NULL DEFAULT '',
      cover_image TEXT NOT NULL DEFAULT '',
      is_active BOOLEAN NOT NULL DEFAULT true,
      display_order INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`ALTER TABLE admin_categories ADD COLUMN IF NOT EXISTS cover_image TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE admin_categories ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true`;
}

export async function getCategoriesFromNeon(): Promise<AdminCategoryRecord[]> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureCategoriesTable(sql);
  const existing = await sql`SELECT * FROM admin_categories ORDER BY display_order ASC, slug ASC`;
  if (existing.length === 0) {
    for (let i = 0; i < LEGACY_CATEGORIES.length; i++) {
      const c = LEGACY_CATEGORIES[i];
      await sql`
        INSERT INTO admin_categories (slug, name_he, h1_he, seo_title, seo_description, intro_he, display_order)
        VALUES (${c.slug}, ${c.nameHe}, ${c.h1He}, ${c.h1He}, '', '', ${i + 1})
        ON CONFLICT (slug) DO NOTHING
      `;
    }
    const seeded = await sql`SELECT * FROM admin_categories ORDER BY display_order ASC, slug ASC`;
    return seeded as AdminCategoryRecord[];
  }
  return existing as AdminCategoryRecord[];
}

export async function upsertCategoryInNeon(input: {
  id?: string;
  slug: string;
  name_he: string;
  h1_he?: string;
  seo_title?: string;
  seo_description?: string;
  intro_he?: string;
  cover_image?: string;
  is_active?: boolean;
  display_order?: number;
}): Promise<AdminCategoryRecord> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureCategoriesTable(sql);
  const rows = await sql`
    INSERT INTO admin_categories (
      slug, name_he, h1_he, seo_title, seo_description, intro_he, cover_image, is_active, display_order, updated_at
    ) VALUES (
      ${input.slug.trim()},
      ${input.name_he.trim()},
      ${input.h1_he || ""},
      ${input.seo_title || ""},
      ${input.seo_description || ""},
      ${input.intro_he || ""},
      ${input.cover_image || ""},
      ${input.is_active !== false},
      ${Number(input.display_order) || 0},
      NOW()
    )
    ON CONFLICT (slug) DO UPDATE SET
      name_he = EXCLUDED.name_he,
      h1_he = EXCLUDED.h1_he,
      seo_title = EXCLUDED.seo_title,
      seo_description = EXCLUDED.seo_description,
      intro_he = EXCLUDED.intro_he,
      cover_image = EXCLUDED.cover_image,
      is_active = EXCLUDED.is_active,
      display_order = EXCLUDED.display_order,
      updated_at = NOW()
    RETURNING *
  `;
  return rows[0] as AdminCategoryRecord;
}

/* ── Products ───────────────────────────────────────────────────────────── */

export interface AdminProductRecord {
  id: string;
  sku: string;
  slug: string;
  name_he: string;
  category_id: string;
  short_desc_he: string;
  min_order_qty: number;
  lead_time_he: string;
  branding_methods: string[];
  images_json: Array<{ url: string; altHe: string; isPrimary?: boolean }>;
  is_featured: boolean;
  is_active: boolean;
  is_hidden?: boolean;
  hidden_always?: boolean;
  visible_from?: string | null;
  visible_until?: string | null;
  sort_order?: number;
  source?: "neon" | "static";
  created_at?: string;
}

async function ensureProductsTable(sql: NeonQueryFunction<false, false>) {
  await sql`
    CREATE TABLE IF NOT EXISTS admin_products (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      sku TEXT UNIQUE NOT NULL,
      slug TEXT NOT NULL,
      name_he TEXT NOT NULL,
      category_id TEXT NOT NULL,
      short_desc_he TEXT NOT NULL DEFAULT '',
      min_order_qty INT NOT NULL DEFAULT 1,
      lead_time_he TEXT NOT NULL DEFAULT '7-10 ימי עסקים',
      branding_methods JSONB NOT NULL DEFAULT '[]'::jsonb,
      images_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      is_featured BOOLEAN NOT NULL DEFAULT false,
      is_active BOOLEAN NOT NULL DEFAULT true,
      is_hidden BOOLEAN NOT NULL DEFAULT false,
      hidden_always BOOLEAN NOT NULL DEFAULT false,
      visible_from TIMESTAMPTZ,
      visible_until TIMESTAMPTZ,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`ALTER TABLE admin_products ADD COLUMN IF NOT EXISTS is_hidden BOOLEAN NOT NULL DEFAULT false`;
  await sql`ALTER TABLE admin_products ADD COLUMN IF NOT EXISTS hidden_always BOOLEAN NOT NULL DEFAULT false`;
  await sql`ALTER TABLE admin_products ADD COLUMN IF NOT EXISTS visible_from TIMESTAMPTZ`;
  await sql`ALTER TABLE admin_products ADD COLUMN IF NOT EXISTS visible_until TIMESTAMPTZ`;
  await sql`ALTER TABLE admin_products ADD COLUMN IF NOT EXISTS sort_order INT NOT NULL DEFAULT 0`;
}

export async function getMergedCatalogProductsFromNeon(): Promise<{
  products: AdminProductRecord[];
  stats: { totalActive: number; neonManaged: number; hidden: number };
}> {
  const staticRows: AdminProductRecord[] = PRODUCTS.filter((p) => p.isActive).map((p, idx) => ({
    id: p.id,
    sku: p.sku,
    slug: p.slug,
    name_he: p.nameHe,
    category_id: p.categorySlug,
    short_desc_he: p.shortDescriptionHe,
    min_order_qty: p.minOrderQty,
    lead_time_he: p.leadTimeDaysHe,
    branding_methods: p.brandingMethods,
    images_json: p.images,
    is_featured: Boolean(p.isFeatured),
    is_active: p.isActive,
    is_hidden: false,
    sort_order: idx + 1,
    source: "static",
  }));

  const sql = await getSql();
  if (!sql) {
    return {
      products: staticRows,
      stats: { totalActive: staticRows.length, neonManaged: 0, hidden: 0 },
    };
  }

  await ensureProductsTable(sql);
  const neonRows = (await sql`
    SELECT * FROM admin_products ORDER BY sort_order ASC, created_at DESC
  `) as AdminProductRecord[];

  const byKey = new Map<string, AdminProductRecord>();
  for (const r of staticRows) {
    byKey.set(r.slug, r);
  }
  for (const nr of neonRows) {
    byKey.set(nr.slug, { ...nr, source: "neon" });
  }

  const merged = Array.from(byKey.values()).sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
  );
  const hidden = merged.filter((p) => p.is_hidden || !p.is_active).length;
  const totalActive = merged.length - hidden;

  return {
    products: merged,
    stats: {
      totalActive,
      neonManaged: neonRows.length,
      hidden,
    },
  };
}

export async function getMergedStorefrontProducts() {
  const { products } = await getMergedCatalogProductsFromNeon();
  const staticBySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));
  const sql = await getSql();
  const catIdToSlug = new Map<string, string>();
  if (sql) {
    try {
      await ensureCategoriesTable(sql);
      const cats = (await sql`SELECT id, slug FROM admin_categories`) as Array<{
        id: string;
        slug: string;
      }>;
      for (const c of cats) {
        catIdToSlug.set(c.id, c.slug);
      }
    } catch {
      // ignore
    }
  }

  const now = Date.now();
  const isVisibleNow = (p: AdminProductRecord) => {
    if (p.is_active === false) return false;
    if (!p.is_hidden) return true;
    if (p.hidden_always) return false;
    if (!p.visible_from && !p.visible_until) return false;
    const fromOk = !p.visible_from || new Date(p.visible_from).getTime() <= now;
    const untilOk = !p.visible_until || new Date(p.visible_until).getTime() >= now;
    return fromOk && untilOk;
  };

  return products
    .filter(isVisibleNow)
    .map((p) => {
      const base = staticBySlug.get(p.slug);
      const resolvedCategorySlug = catIdToSlug.get(p.category_id) || p.category_id;
      return {
        id: p.id,
        slug: p.slug,
        sku: p.sku,
        nameHe: p.name_he,
        categorySlug: resolvedCategorySlug,
        shortDescriptionHe: p.short_desc_he || base?.shortDescriptionHe || "",
        descriptionHe:
          base?.descriptionHe ||
          `${p.short_desc_he || p.name_he} כולל סקיצה לאישור לפני ייצור ואספקה לכל הארץ.`,
        metaDescriptionHe: base?.metaDescriptionHe,
        images:
          p.images_json && p.images_json.length > 0
            ? p.images_json
            : base?.images || [],
        colors: base?.colors || [],
        colorImages: base?.colorImages,
        brandingMethods: (Array.isArray(p.branding_methods)
          ? p.branding_methods
          : base?.brandingMethods || []) as import("@/types").BrandingMethod[],
        minOrderQty: p.min_order_qty || 1,
        leadTimeDaysHe: p.lead_time_he || "7-10 ימי עסקים",
        specs: base?.specs || { אספקה: "כל הארץ" },
        audienceTags: base?.audienceTags || ["עובדים ורווחה", "לקוחות וחגים"],
        isFeatured:
          typeof p.is_featured === "boolean" ? p.is_featured : Boolean(base?.isFeatured),
        isActive: true,
      };
    });
}

export async function syncAllCatalogProductsToNeon(): Promise<{ synced: number }> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureProductsTable(sql);
  let synced = 0;
  for (let i = 0; i < PRODUCTS.length; i++) {
    const p = PRODUCTS[i];
    if (!p.isActive) continue;
    await sql`
      INSERT INTO admin_products (
        sku, slug, name_he, category_id, short_desc_he, min_order_qty, lead_time_he,
        branding_methods, images_json, is_featured, is_active, is_hidden, sort_order
      ) VALUES (
        ${p.sku},
        ${p.slug},
        ${p.nameHe},
        ${p.categorySlug},
        ${p.shortDescriptionHe},
        ${p.minOrderQty},
        ${p.leadTimeDaysHe},
        ${JSON.stringify(p.brandingMethods)}::jsonb,
        ${JSON.stringify(p.images)}::jsonb,
        ${Boolean(p.isFeatured)},
        ${p.isActive},
        false,
        ${i + 1}
      )
      ON CONFLICT (sku) DO NOTHING
    `;
    synced++;
  }
  return { synced };
}

export async function upsertProductInNeon(input: {
  id?: string;
  sku: string;
  slug: string;
  name_he: string;
  category_id: string;
  short_desc_he?: string;
  min_order_qty?: number;
  lead_time_he?: string;
  branding_methods?: string[];
  images_json?: Array<{ url: string; altHe: string; isPrimary?: boolean }>;
  is_featured?: boolean;
  is_active?: boolean;
  is_hidden?: boolean;
  hidden_always?: boolean;
  visible_from?: string | null;
  visible_until?: string | null;
}): Promise<AdminProductRecord> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureProductsTable(sql);
  const brandingJson = JSON.stringify(input.branding_methods || []);
  const imagesJson = JSON.stringify(input.images_json || []);
  const isHidden = Boolean(input.is_hidden);
  const hiddenAlways = Boolean(input.hidden_always);
  const visibleFrom = input.visible_from ? input.visible_from : null;
  const visibleUntil = input.visible_until ? input.visible_until : null;

  if (input.id && /^[0-9a-f-]{36}$/i.test(input.id)) {
    const rows = await sql`
      UPDATE admin_products SET
        sku = ${input.sku.trim()},
        slug = ${input.slug.trim()},
        name_he = ${input.name_he.trim()},
        category_id = ${input.category_id},
        short_desc_he = ${input.short_desc_he || ""},
        min_order_qty = ${Number(input.min_order_qty) || 1},
        lead_time_he = ${input.lead_time_he || "7-10 ימי עסקים"},
        branding_methods = ${brandingJson}::jsonb,
        images_json = ${imagesJson}::jsonb,
        is_featured = ${Boolean(input.is_featured)},
        is_active = ${input.is_active !== false},
        is_hidden = ${isHidden},
        hidden_always = ${hiddenAlways},
        visible_from = ${visibleFrom}::timestamptz,
        visible_until = ${visibleUntil}::timestamptz,
        updated_at = NOW()
      WHERE id = ${input.id}::uuid
      RETURNING *
    `;
    if (rows.length > 0) return rows[0] as AdminProductRecord;
  }

  const rows = await sql`
    INSERT INTO admin_products (
      sku, slug, name_he, category_id, short_desc_he, min_order_qty, lead_time_he,
      branding_methods, images_json, is_featured, is_active, is_hidden, hidden_always,
      visible_from, visible_until, updated_at
    ) VALUES (
      ${input.sku.trim()},
      ${input.slug.trim()},
      ${input.name_he.trim()},
      ${input.category_id},
      ${input.short_desc_he || ""},
      ${Number(input.min_order_qty) || 1},
      ${input.lead_time_he || "7-10 ימי עסקים"},
      ${brandingJson}::jsonb,
      ${imagesJson}::jsonb,
      ${Boolean(input.is_featured)},
      ${input.is_active !== false},
      ${isHidden},
      ${hiddenAlways},
      ${visibleFrom}::timestamptz,
      ${visibleUntil}::timestamptz,
      NOW()
    )
    ON CONFLICT (sku) DO UPDATE SET
      slug = EXCLUDED.slug,
      name_he = EXCLUDED.name_he,
      category_id = EXCLUDED.category_id,
      short_desc_he = EXCLUDED.short_desc_he,
      min_order_qty = EXCLUDED.min_order_qty,
      lead_time_he = EXCLUDED.lead_time_he,
      branding_methods = EXCLUDED.branding_methods,
      images_json = EXCLUDED.images_json,
      is_featured = EXCLUDED.is_featured,
      is_active = EXCLUDED.is_active,
      is_hidden = EXCLUDED.is_hidden,
      hidden_always = EXCLUDED.hidden_always,
      visible_from = EXCLUDED.visible_from,
      visible_until = EXCLUDED.visible_until,
      updated_at = NOW()
    RETURNING *
  `;
  return rows[0] as AdminProductRecord;
}

export async function toggleProductFieldInNeon(
  id: string,
  field: "is_active" | "is_featured" | "is_hidden" | "sort_order",
  value: boolean | number,
  sku?: string
): Promise<void> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureProductsTable(sql);

  const isUuid = /^[0-9a-f-]{36}$/i.test(id);
  if (!isUuid && sku) {
    const staticProd = PRODUCTS.find((p) => p.sku === sku || p.id === id);
    if (staticProd) {
      await upsertProductInNeon({
        sku: staticProd.sku,
        slug: staticProd.slug,
        name_he: staticProd.nameHe,
        category_id: staticProd.categorySlug,
        short_desc_he: staticProd.shortDescriptionHe,
        min_order_qty: staticProd.minOrderQty,
        lead_time_he: staticProd.leadTimeDaysHe,
        branding_methods: staticProd.brandingMethods,
        images_json: staticProd.images,
        is_featured: field === "is_featured" ? Boolean(value) : Boolean(staticProd.isFeatured),
        is_active: field === "is_active" ? Boolean(value) : staticProd.isActive,
        is_hidden: field === "is_hidden" ? Boolean(value) : false,
      });
      return;
    }
  }

  if (field === "is_active") {
    await sql`UPDATE admin_products SET is_active = ${Boolean(value)}, updated_at = NOW() WHERE id = ${id}::uuid`;
  } else if (field === "is_featured") {
    await sql`UPDATE admin_products SET is_featured = ${Boolean(value)}, updated_at = NOW() WHERE id = ${id}::uuid`;
  } else if (field === "is_hidden") {
    await sql`UPDATE admin_products SET is_hidden = ${Boolean(value)}, updated_at = NOW() WHERE id = ${id}::uuid`;
  } else if (field === "sort_order") {
    await sql`UPDATE admin_products SET sort_order = ${Number(value)}, updated_at = NOW() WHERE id = ${id}::uuid`;
  }
}

export async function deleteProductFromNeon(id: string): Promise<void> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureProductsTable(sql);
  await sql`DELETE FROM admin_products WHERE id = ${id}::uuid`;
}

export async function getAdminDashboardStatsFromNeon() {
  const health = await checkNeonHealth();
  if (!health.connected) {
    return {
      connected: false,
      error: health.error,
      productsCount: PRODUCTS.filter((p) => p.isActive).length,
      neonManagedCount: 0,
      hiddenCount: 0,
      categoriesCount: LEGACY_CATEGORIES.length,
      newLeadsCount: 0,
      promotionsCount: 0,
      scheduledPromotionsCount: 0,
      publishedPostsCount: 0,
    };
  }
  const sql = (await getSql())!;
  await ensureCategoriesTable(sql);

  const [{ stats }, catRes] = await Promise.all([
    getMergedCatalogProductsFromNeon(),
    sql`SELECT COUNT(*)::int AS count FROM admin_categories`,
  ]);

  let newLeadsCount = 0;
  try {
    const leadsRes = await sql`SELECT COUNT(*)::int AS count FROM leads WHERE status = 'new'`;
    newLeadsCount = Number(leadsRes[0]?.count ?? 0);
  } catch {
    newLeadsCount = 0;
  }

  let promotionsCount = 0;
  let scheduledPromotionsCount = 0;
  try {
    const promoRes = await sql`SELECT COUNT(*)::int AS count FROM promo_banners WHERE is_active = true`;
    promotionsCount = Number(promoRes[0]?.count ?? 0);
    const schedRes = await sql`
      SELECT COUNT(*)::int AS count FROM promo_banners
      WHERE is_active = true AND start_at IS NOT NULL AND start_at > NOW()
    `;
    scheduledPromotionsCount = Number(schedRes[0]?.count ?? 0);
  } catch {
    promotionsCount = 0;
  }

  let publishedPostsCount = 0;
  try {
    const blogRes = await sql`SELECT COUNT(*)::int AS count FROM blog_posts WHERE status = 'published'`;
    publishedPostsCount = Number(blogRes[0]?.count ?? 0);
  } catch {
    publishedPostsCount = 0;
  }

  return {
    connected: true,
    productsCount: stats.totalActive,
    neonManagedCount: stats.neonManaged,
    hiddenCount: stats.hidden,
    categoriesCount: Number(catRes[0]?.count ?? LEGACY_CATEGORIES.length),
    newLeadsCount,
    promotionsCount,
    scheduledPromotionsCount,
    publishedPostsCount,
  };
}
