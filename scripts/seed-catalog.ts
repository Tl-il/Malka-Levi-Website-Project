/**
 * Seed script for Malka Levi catalog (8 categories + 178 products).
 * Usage: npx tsx scripts/seed-catalog.ts
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in environment.
 */
import { createClient } from "@supabase/supabase-js";
import { LEGACY_CATEGORIES } from "../src/data/site-config";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const SKU_PREFIXES: Record<string, string> = {
  "office-accessories": "OF",
  "textile-workwear": "TX",
  "bottles-mugs": "HP",
  "usb-electronics": "EL",
  keychains: "KC",
  "bags-luggage": "BG",
  coolers: "CL",
  "misc-gifts": "MG",
};

async function seed() {
  console.log("Seeding 8 categories...");

  const categoryRows = LEGACY_CATEGORIES.map((cat, idx) => ({
    slug: cat.slug,
    legacy_path: cat.legacyPath,
    name_he: cat.nameHe,
    h1_he: cat.h1He,
    seo_title: `${cat.h1He} | מלכה לוי - מוצרי פרסום ומיתוג`,
    seo_description: `${cat.h1He} באיכות גבוהה עם מיתוג לוגו בהתאמה אישית לעסקים, ארגונים וועדי עובדים. משלוחים לכל הארץ.`,
    intro_he: `מבחר ${cat.nameHe} איכותיים למיתוג עסקי, כנסים ומתנות לעובדים ולקוחות.`,
    display_order: idx + 1,
  }));

  const { data: insertedCats, error: catErr } = await supabase
    .from("categories")
    .upsert(categoryRows, { onConflict: "slug" })
    .select("id, slug, name_he");

  if (catErr || !insertedCats) {
    console.error("Failed to seed categories:", catErr);
    process.exit(1);
  }

  const catIdBySlug = new Map(insertedCats.map((c) => [c.slug, c.id]));

  const products: Array<Record<string, unknown>> = [];

  for (const cat of LEGACY_CATEGORIES) {
    const categoryId = catIdBySlug.get(cat.slug);
    if (!categoryId) continue;
    const prefix = SKU_PREFIXES[cat.slug] || "ML";

    for (let i = 1; i <= cat.legacyCount; i++) {
      const num = String(i).padStart(4, "0");
      const sku = `${prefix}${num}`;
      const slug = `${cat.slug}-${sku.toLowerCase()}`;

      products.push({
        sku,
        slug,
        name_he: `${cat.nameHe} דגם ${sku}`,
        category_id: categoryId,
        short_desc_he: `מוצר פרסום איכותי מקטגוריית ${cat.nameHe} המתאים למיתוג לוגו עסקי.`,
        full_desc_he: `מוצר פרסום ומיתוג מקצועי מקטגוריית ${cat.nameHe} מבית מלכה לוי. כולל אישור גרפי לפני ייצור ואספקה לכל הארץ.`,
        branding_methods: ["laser_engraving", "screen_print", "uv_print"],
        min_order_qty: 50,
        lead_time_he: "7-10 ימי עסקים",
        audience_tags: ["עובדים ורווחה", "לקוחות וחגים"],
        is_featured: i === 1,
        is_active: true,
      });
    }
  }

  console.log(`Seeding ${products.length} products...`);
  const { error: prodErr } = await supabase
    .from("products")
    .upsert(products, { onConflict: "sku" });

  if (prodErr) {
    console.error("Failed to seed products:", prodErr);
    process.exit(1);
  }

  console.log("Seed completed successfully!");
}

seed();
