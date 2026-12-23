import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { getEnvVar } from "./env";
import { LEGACY_CATEGORIES, SITE_CONFIG } from "@/data/site-config";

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
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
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
      id, site_name, phone, whatsapp_number, email, address, facebook_url, default_whatsapp_msg, updated_at
    ) VALUES (
      'default',
      ${input.site_name},
      ${input.phone},
      ${input.whatsapp_number},
      ${input.email},
      ${input.address},
      ${input.facebook_url},
      ${input.default_whatsapp_msg},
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
      display_order INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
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
  display_order?: number;
}): Promise<AdminCategoryRecord> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureCategoriesTable(sql);
  const rows = await sql`
    INSERT INTO admin_categories (
      slug, name_he, h1_he, seo_title, seo_description, intro_he, display_order, updated_at
    ) VALUES (
      ${input.slug.trim()},
      ${input.name_he.trim()},
      ${input.h1_he || ""},
      ${input.seo_title || ""},
      ${input.seo_description || ""},
      ${input.intro_he || ""},
      ${Number(input.display_order) || 0},
      NOW()
    )
    ON CONFLICT (slug) DO UPDATE SET
      name_he = EXCLUDED.name_he,
      h1_he = EXCLUDED.h1_he,
      seo_title = EXCLUDED.seo_title,
      seo_description = EXCLUDED.seo_description,
      intro_he = EXCLUDED.intro_he,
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
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function getProductsFromNeon(): Promise<AdminProductRecord[]> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureProductsTable(sql);
  const rows = await sql`SELECT * FROM admin_products ORDER BY created_at DESC`;
  return rows as AdminProductRecord[];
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
}): Promise<AdminProductRecord> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureProductsTable(sql);
  const brandingJson = JSON.stringify(input.branding_methods || []);
  const imagesJson = JSON.stringify(input.images_json || []);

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
        updated_at = NOW()
      WHERE id = ${input.id}::uuid
      RETURNING *
    `;
    if (rows.length > 0) return rows[0] as AdminProductRecord;
  }

  const rows = await sql`
    INSERT INTO admin_products (
      sku, slug, name_he, category_id, short_desc_he, min_order_qty, lead_time_he,
      branding_methods, images_json, is_featured, is_active, updated_at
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
      updated_at = NOW()
    RETURNING *
  `;
  return rows[0] as AdminProductRecord;
}

export async function toggleProductFieldInNeon(
  id: string,
  field: "is_active" | "is_featured",
  value: boolean
): Promise<void> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureProductsTable(sql);
  if (field === "is_active") {
    await sql`UPDATE admin_products SET is_active = ${value}, updated_at = NOW() WHERE id = ${id}::uuid`;
  } else {
    await sql`UPDATE admin_products SET is_featured = ${value}, updated_at = NOW() WHERE id = ${id}::uuid`;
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
      productsCount: 0,
      categoriesCount: 0,
      newLeadsCount: 0,
      promotionsCount: 0,
    };
  }
  const sql = (await getSql())!;
  await ensureProductsTable(sql);
  await ensureCategoriesTable(sql);

  const [prodRes, catRes] = await Promise.all([
    sql`SELECT COUNT(*)::int AS count FROM admin_products`,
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
  try {
    const promoRes = await sql`SELECT COUNT(*)::int AS count FROM promo_banners WHERE is_active = true`;
    promotionsCount = Number(promoRes[0]?.count ?? 0);
  } catch {
    promotionsCount = 0;
  }

  return {
    connected: true,
    productsCount: Number(prodRes[0]?.count ?? 0),
    categoriesCount: Number(catRes[0]?.count ?? 0),
    newLeadsCount,
    promotionsCount,
  };
}
