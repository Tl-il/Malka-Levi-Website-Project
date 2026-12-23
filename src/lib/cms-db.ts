import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { getEnvVar } from "./env";

async function getSql(): Promise<NeonQueryFunction<false, false> | null> {
  const url = (await getEnvVar("DATABASE_URL"))?.trim();
  if (!url) return null;
  return neon(url);
}

export async function ensureCmsTables(sql: NeonQueryFunction<false, false>) {
  await sql`
    CREATE TABLE IF NOT EXISTS home_sections (
      key TEXT PRIMARY KEY,
      title TEXT NOT NULL DEFAULT '',
      subtitle TEXT NOT NULL DEFAULT '',
      is_visible BOOLEAN NOT NULL DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      active_from TIMESTAMPTZ,
      active_until TIMESTAMPTZ,
      config_json JSONB NOT NULL DEFAULT '{}'::jsonb
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS static_pages (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      seo_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      content_md TEXT NOT NULL DEFAULT '',
      is_published BOOLEAN NOT NULL DEFAULT true,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS navigation_items (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      location TEXT NOT NULL DEFAULT 'header',
      label_he TEXT NOT NULL,
      url TEXT NOT NULL,
      open_new_tab BOOLEAN NOT NULL DEFAULT false,
      sort_order INT NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT true,
      parent_id UUID
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS media_assets (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      filename TEXT NOT NULL,
      url_or_data TEXT NOT NULL,
      alt_he TEXT NOT NULL DEFAULT '',
      tags_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS redirects (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      source_path TEXT UNIQUE NOT NULL,
      target_path TEXT NOT NULL,
      status_code INT NOT NULL DEFAULT 301,
      is_active BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS faqs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      page_scope TEXT NOT NULL DEFAULT 'all',
      sort_order INT NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT true
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS trust_items (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      item_type TEXT NOT NULL DEFAULT 'logo',
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      sort_order INT NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT true
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS admin_audit_log (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL DEFAULT '',
      action TEXT NOT NULL,
      summary_he TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS campaigns (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      banner_image TEXT NOT NULL DEFAULT '',
      product_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
      start_at TIMESTAMPTZ,
      end_at TIMESTAMPTZ,
      is_active BOOLEAN NOT NULL DEFAULT true,
      seo_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      whatsapp_prefill TEXT NOT NULL DEFAULT ''
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS product_kits (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug TEXT UNIQUE NOT NULL,
      name_he TEXT NOT NULL,
      short_desc_he TEXT NOT NULL DEFAULT '',
      cover_image TEXT NOT NULL DEFAULT '',
      product_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
      badge_he TEXT NOT NULL DEFAULT '',
      is_active BOOLEAN NOT NULL DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS client_proposals (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      token TEXT UNIQUE NOT NULL,
      client_name TEXT NOT NULL,
      intro_note_he TEXT NOT NULL DEFAULT '',
      product_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
      access_code TEXT,
      expires_at TIMESTAMPTZ,
      view_count INT NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS site_presets (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name_he TEXT NOT NULL,
      hero_title TEXT NOT NULL DEFAULT '',
      hero_subtitle TEXT NOT NULL DEFAULT '',
      accent_color TEXT NOT NULL DEFAULT '#4A1D6E',
      active_from TIMESTAMPTZ,
      active_until TIMESTAMPTZ,
      is_active_preset BOOLEAN NOT NULL DEFAULT false
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS search_logs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      query TEXT NOT NULL,
      results_count INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function logAudit(
  entityType: string,
  entityId: string,
  action: string,
  summaryHe: string
) {
  try {
    const sql = await getSql();
    if (!sql) return;
    await ensureCmsTables(sql);
    await sql`
      INSERT INTO admin_audit_log (entity_type, entity_id, action, summary_he)
      VALUES (${entityType}, ${entityId}, ${action}, ${summaryHe})
    `;
  } catch {
    // non-fatal
  }
}

export async function getStaticPageOverride(slug: string): Promise<{
  title: string;
  content_md: string;
} | null> {
  try {
    const sql = await getSql();
    if (!sql) return null;
    await ensureCmsTables(sql);
    const rows = await sql`
      SELECT title, content_md FROM static_pages
      WHERE slug = ${slug} AND is_published = true
      LIMIT 1
    `;
    if (rows.length === 0) return null;
    const row = rows[0] as { title: string; content_md: string };
    if (!row.content_md?.trim()) return null;
    return row;
  } catch {
    return null;
  }
}

export async function getCmsSql() {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureCmsTables(sql);
  return sql;
}
