import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { getEnvVar } from "./env";

export interface BrandingMethodRecord {
  id: string;
  key: string;
  label_he: string;
  short_desc_he: string;
  image_url: string;
  showcase_product_slugs: string[];
  show_in_showcase: boolean;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

const DEFAULT_BRANDING_SEED: Array<{
  key: string;
  label_he: string;
  short_desc_he: string;
  sort_order: number;
}> = [
  { key: "laser_engraving", label_he: "חריטת לייזר", short_desc_he: "חריטה מדויקת ועמידה על מתכת, עץ וזכוכית", sort_order: 1 },
  { key: "screen_print", label_he: "הדפסת משי", short_desc_he: "הדפסה חדה ועמידה על תיקים, טקסטיל ובקבוקים", sort_order: 2 },
  { key: "pad_print", label_he: "הדפסת טמפון", short_desc_he: "מתאימה לעטים, גאדג׳טים ומשטחים מעוגלים", sort_order: 3 },
  { key: "uv_print", label_he: "הדפסת UV", short_desc_he: "הדפסה צבעונית מלאה ישירות על המוצר", sort_order: 4 },
  { key: "dtf_print", label_he: "הדפסת DTF", short_desc_he: "הדפסה צבעונית גמישה ועמידה בכביסה לטקסטיל ותיקים", sort_order: 5 },
  { key: "sublimation", label_he: "סובלימציה", short_desc_he: "הטמעת צבע מלאה על ספלים ומוצרי פוליאסטר", sort_order: 6 },
  { key: "embroidery", label_he: "רקמה", short_desc_he: "רקמה ממוחשבת יוקרתית לביגוד, כובעים ותיקים", sort_order: 7 },
  { key: "embossing", label_he: "הטבעה", short_desc_he: "הטבעה יוקרתית על עור ודמוי עור", sort_order: 8 },
];

async function getSql(): Promise<NeonQueryFunction<false, false> | null> {
  const url = (await getEnvVar("DATABASE_URL"))?.trim();
  if (!url) return null;
  return neon(url);
}

async function ensureBrandingTable(sql: NeonQueryFunction<false, false>) {
  await sql`
    CREATE TABLE IF NOT EXISTS branding_methods (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      key TEXT UNIQUE NOT NULL,
      label_he TEXT NOT NULL,
      short_desc_he TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      showcase_product_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
      show_in_showcase BOOLEAN NOT NULL DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function getAllBrandingMethodsFromNeon(): Promise<BrandingMethodRecord[]> {
  const sql = await getSql();
  if (!sql) return [];
  await ensureBrandingTable(sql);
  const existing = await sql`SELECT * FROM branding_methods ORDER BY sort_order ASC, created_at ASC`;
  if (existing.length === 0) {
    for (const item of DEFAULT_BRANDING_SEED) {
      await sql`
        INSERT INTO branding_methods (key, label_he, short_desc_he, sort_order, is_active, show_in_showcase)
        VALUES (${item.key}, ${item.label_he}, ${item.short_desc_he}, ${item.sort_order}, true, true)
        ON CONFLICT (key) DO NOTHING
      `;
    }
    const seeded = await sql`SELECT * FROM branding_methods ORDER BY sort_order ASC, created_at ASC`;
    return seeded as BrandingMethodRecord[];
  }
  return existing as BrandingMethodRecord[];
}

export async function getActiveBrandingMethodsFromNeon(): Promise<BrandingMethodRecord[]> {
  const all = await getAllBrandingMethodsFromNeon();
  return all.filter((m) => m.is_active);
}

export async function upsertBrandingMethodInNeon(input: {
  id?: string;
  key: string;
  label_he: string;
  short_desc_he?: string;
  image_url?: string;
  showcase_product_slugs?: string[];
  show_in_showcase?: boolean;
  sort_order?: number;
  is_active?: boolean;
}): Promise<BrandingMethodRecord> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureBrandingTable(sql);
  const slugsJson = JSON.stringify(input.showcase_product_slugs || []);

  if (input.id && /^[0-9a-f-]{36}$/i.test(input.id)) {
    const rows = await sql`
      UPDATE branding_methods SET
        key = ${input.key.trim()},
        label_he = ${input.label_he.trim()},
        short_desc_he = ${input.short_desc_he || ""},
        image_url = ${input.image_url || ""},
        showcase_product_slugs = ${slugsJson}::jsonb,
        show_in_showcase = ${input.show_in_showcase !== false},
        sort_order = ${Number(input.sort_order) || 0},
        is_active = ${input.is_active !== false},
        updated_at = NOW()
      WHERE id = ${input.id}::uuid
      RETURNING *
    `;
    if (rows.length > 0) return rows[0] as BrandingMethodRecord;
  }

  const rows = await sql`
    INSERT INTO branding_methods (
      key, label_he, short_desc_he, image_url, showcase_product_slugs,
      show_in_showcase, sort_order, is_active, updated_at
    ) VALUES (
      ${input.key.trim()},
      ${input.label_he.trim()},
      ${input.short_desc_he || ""},
      ${input.image_url || ""},
      ${slugsJson}::jsonb,
      ${input.show_in_showcase !== false},
      ${Number(input.sort_order) || 0},
      ${input.is_active !== false},
      NOW()
    )
    ON CONFLICT (key) DO UPDATE SET
      label_he = EXCLUDED.label_he,
      short_desc_he = EXCLUDED.short_desc_he,
      image_url = EXCLUDED.image_url,
      showcase_product_slugs = EXCLUDED.showcase_product_slugs,
      show_in_showcase = EXCLUDED.show_in_showcase,
      sort_order = EXCLUDED.sort_order,
      is_active = EXCLUDED.is_active,
      updated_at = NOW()
    RETURNING *
  `;
  return rows[0] as BrandingMethodRecord;
}

export async function deleteBrandingMethodFromNeon(id: string): Promise<void> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureBrandingTable(sql);
  await sql`DELETE FROM branding_methods WHERE id = ${id}::uuid`;
}
