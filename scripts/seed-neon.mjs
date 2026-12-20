import fs from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL?.trim();
if (!databaseUrl) {
  console.error("ERROR: DATABASE_URL environment variable is required.");
  process.exit(1);
}

const sql = neon(databaseUrl);

const CATEGORIES = [
  { slug: "office-accessories", name_he: "אביזרי שולחן ומשרד", sort_order: 1 },
  { slug: "textile-workwear", name_he: "כובעים וטקסטיל ממותג", sort_order: 2 },
  { slug: "bottles-mugs", name_he: "בקבוקים וכוסות תרמיות", sort_order: 3 },
  { slug: "usb-electronics", name_he: "מוצרי USB ואלקטרוניקה", sort_order: 4 },
  { slug: "keychains", name_he: "מחזיקי מפתחות", sort_order: 5 },
  { slug: "bags-luggage", name_he: "תיקים ומזוודות", sort_order: 6 },
  { slug: "coolers", name_he: "צידניות", sort_order: 7 },
  { slug: "misc-gifts", name_he: "שונות ומתנות", sort_order: 8 },
];

async function run() {
  console.log("Applying schema...");
  const schemaPath = path.join(process.cwd(), "src/db/schema.sql");
  const schemaSql = fs.readFileSync(schemaPath, "utf8");
  const statements = schemaSql
    .split(/;\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  for (const stmt of statements) {
    await sql.query(stmt);
  }

  console.log("Seeding categories (idempotent)...");
  for (const cat of CATEGORIES) {
    await sql`
      INSERT INTO categories (slug, name_he, sort_order, is_active)
      VALUES (${cat.slug}, ${cat.name_he}, ${cat.sort_order}, TRUE)
      ON CONFLICT (slug) DO NOTHING
    `;
  }

  const productsPath = path.join(process.cwd(), "db/migrated-products.json");
  const rawProducts = JSON.parse(fs.readFileSync(productsPath, "utf8"));

  console.log(`Seeding ${rawProducts.length} products (idempotent)...`);
  for (const item of rawProducts) {
    const slug = `${item.categorySlug}-${String(item.sku).toLowerCase()}`;
    const isActive = item.isActive !== false;
    await sql`
      INSERT INTO products (sku, slug, name_he, category_slug, image_url, is_active)
      VALUES (${item.sku}, ${slug}, ${item.nameHe}, ${item.categorySlug}, ${item.imageUrl}, ${isActive})
      ON CONFLICT (sku) DO NOTHING
    `;
  }

  console.log("Neon seed completed successfully.");
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
