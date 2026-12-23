import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { getEnvVar } from "./env";

export type PromoPlacement = "top_bar" | "popup" | "inline_home" | "floating_card";
export type PromoFrequency =
  | "always"
  | "once_per_session"
  | "once_ever"
  | "every_x_days"
  | "max_n_times";
export type PromoThemeVariant = "purple" | "gold" | "dark" | "light";

export interface PromoBannerRecord {
  id: string;
  title: string;
  body: string;
  coupon_code: string | null;
  cta_label: string | null;
  cta_url: string | null;
  placement: PromoPlacement;
  target_pages: string;
  start_at: string | null;
  end_at: string | null;
  frequency: PromoFrequency;
  frequency_value: number;
  delay_seconds: number;
  theme_variant: PromoThemeVariant;
  priority: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

async function getSql(): Promise<NeonQueryFunction<false, false> | null> {
  const url = (await getEnvVar("DATABASE_URL"))?.trim();
  if (!url) return null;
  return neon(url);
}

async function ensurePromotionsTable(sql: NeonQueryFunction<false, false>) {
  await sql`
    CREATE TABLE IF NOT EXISTS promo_banners (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      body TEXT NOT NULL DEFAULT '',
      coupon_code TEXT,
      cta_label TEXT,
      cta_url TEXT,
      placement TEXT NOT NULL DEFAULT 'top_bar',
      target_pages TEXT NOT NULL DEFAULT 'all',
      start_at TIMESTAMPTZ,
      end_at TIMESTAMPTZ,
      frequency TEXT NOT NULL DEFAULT 'always',
      frequency_value INT NOT NULL DEFAULT 1,
      delay_seconds INT NOT NULL DEFAULT 2,
      theme_variant TEXT NOT NULL DEFAULT 'purple',
      priority INT NOT NULL DEFAULT 10,
      is_active BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function getAllPromotionsFromNeon(): Promise<PromoBannerRecord[]> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensurePromotionsTable(sql);
  const rows = await sql`
    SELECT * FROM promo_banners
    ORDER BY priority DESC, created_at DESC
  `;
  return rows as PromoBannerRecord[];
}

export async function getActivePromotionsFromNeon(): Promise<PromoBannerRecord[]> {
  const sql = await getSql();
  if (!sql) return [];
  await ensurePromotionsTable(sql);
  const rows = await sql`
    SELECT * FROM promo_banners
    WHERE is_active = true
      AND (start_at IS NULL OR start_at <= NOW())
      AND (end_at IS NULL OR end_at >= NOW())
    ORDER BY priority DESC, created_at DESC
  `;
  return rows as PromoBannerRecord[];
}

export async function upsertPromotionInNeon(input: {
  id?: string;
  title: string;
  body?: string;
  coupon_code?: string | null;
  cta_label?: string | null;
  cta_url?: string | null;
  placement: PromoPlacement;
  target_pages: string;
  start_at?: string | null;
  end_at?: string | null;
  frequency: PromoFrequency;
  frequency_value?: number;
  delay_seconds?: number;
  theme_variant: PromoThemeVariant;
  priority?: number;
  is_active?: boolean;
}): Promise<PromoBannerRecord> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensurePromotionsTable(sql);

  const startAt = input.start_at ? input.start_at : null;
  const endAt = input.end_at ? input.end_at : null;

  if (input.id && /^[0-9a-f-]{36}$/i.test(input.id)) {
    const rows = await sql`
      UPDATE promo_banners SET
        title = ${input.title.trim()},
        body = ${input.body || ""},
        coupon_code = ${input.coupon_code?.trim() || null},
        cta_label = ${input.cta_label?.trim() || null},
        cta_url = ${input.cta_url?.trim() || null},
        placement = ${input.placement},
        target_pages = ${input.target_pages || "all"},
        start_at = ${startAt}::timestamptz,
        end_at = ${endAt}::timestamptz,
        frequency = ${input.frequency || "always"},
        frequency_value = ${Number(input.frequency_value) || 1},
        delay_seconds = ${Number(input.delay_seconds) || 0},
        theme_variant = ${input.theme_variant || "purple"},
        priority = ${Number(input.priority) || 10},
        is_active = ${input.is_active !== false},
        updated_at = NOW()
      WHERE id = ${input.id}::uuid
      RETURNING *
    `;
    if (rows.length > 0) return rows[0] as PromoBannerRecord;
  }

  const rows = await sql`
    INSERT INTO promo_banners (
      title, body, coupon_code, cta_label, cta_url,
      placement, target_pages, start_at, end_at,
      frequency, frequency_value, delay_seconds,
      theme_variant, priority, is_active, updated_at
    ) VALUES (
      ${input.title.trim()},
      ${input.body || ""},
      ${input.coupon_code?.trim() || null},
      ${input.cta_label?.trim() || null},
      ${input.cta_url?.trim() || null},
      ${input.placement},
      ${input.target_pages || "all"},
      ${startAt}::timestamptz,
      ${endAt}::timestamptz,
      ${input.frequency || "always"},
      ${Number(input.frequency_value) || 1},
      ${Number(input.delay_seconds) || 0},
      ${input.theme_variant || "purple"},
      ${Number(input.priority) || 10},
      ${input.is_active !== false},
      NOW()
    )
    RETURNING *
  `;
  return rows[0] as PromoBannerRecord;
}

export async function togglePromotionActiveInNeon(
  id: string,
  isActive: boolean
): Promise<void> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensurePromotionsTable(sql);
  await sql`
    UPDATE promo_banners
    SET is_active = ${isActive}, updated_at = NOW()
    WHERE id = ${id}::uuid
  `;
}

export async function deletePromotionFromNeon(id: string): Promise<void> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensurePromotionsTable(sql);
  await sql`DELETE FROM promo_banners WHERE id = ${id}::uuid`;
}
