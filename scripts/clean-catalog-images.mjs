import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const CATEGORIES = [
  { slug: "office-accessories", prefix: "OFF", nameHe: "אביזרי שולחן ומשרד" },
  { slug: "textile-workwear", prefix: "TEX", nameHe: "טקסטיל ובגדי עבודה" },
  { slug: "bottles-mugs", prefix: "BOT", nameHe: "בקבוק / כוס ממותגת" },
  { slug: "usb-electronics", prefix: "USB", nameHe: "מוצר USB / אלקטרוניקה" },
  { slug: "keychains", prefix: "KEY", nameHe: "מחזיק מפתחות ממותג" },
  { slug: "bags-luggage", prefix: "BAG", nameHe: "תיק / מזוודה ממותגת" },
  { slug: "coolers", prefix: "CLR", nameHe: "צידנית ממותגת" },
  { slug: "misc-gifts", prefix: "MSC", nameHe: "מתנה ממותגת" },
];

async function main() {
  const rootDir = process.cwd();
  const catalogDir = path.join(rootDir, "public", "images", "catalog");

  // 1. Scan all files, compute SHA-256 and dimensions
  const fileEntries = [];
  const hashCategories = new Map(); // hash -> Set<slug>

  for (const cat of CATEGORIES) {
    const dir = path.join(catalogDir, cat.slug);
    let files = [];
    try {
      files = (await fs.readdir(dir)).filter((f) => f.endsWith(".webp")).sort();
    } catch {
      continue;
    }

    for (const file of files) {
      const fullPath = path.join(dir, file);
      const buf = await fs.readFile(fullPath);
      const hash = crypto.createHash("sha256").update(buf).digest("hex");
      const meta = await sharp(buf).metadata();
      const width = meta.width || 0;
      const height = meta.height || 0;

      fileEntries.push({
        slug: cat.slug,
        file,
        fullPath,
        hash,
        width,
        height,
      });

      if (!hashCategories.has(hash)) {
        hashCategories.set(hash, new Set());
      }
      hashCategories.get(hash).add(cat.slug);
    }
  }

  // 2. Delete shared hashes (>1 category), small images (<150x150), and intra-category duplicates
  const seenInCategory = new Set();
  const keptByCategory = new Map();
  let deletedCount = 0;

  for (const entry of fileEntries) {
    const catCount = hashCategories.get(entry.hash)?.size || 0;
    const isShared = catCount > 1;
    const isTooSmall = entry.width < 150 || entry.height < 150;
    const intraKey = `${entry.slug}:${entry.hash}`;
    const isDuplicate = seenInCategory.has(intraKey);

    if (isShared || isTooSmall || isDuplicate) {
      await fs.unlink(entry.fullPath);
      deletedCount += 1;
    } else {
      seenInCategory.add(intraKey);
      if (!keptByCategory.has(entry.slug)) {
        keptByCategory.set(entry.slug, []);
      }
      keptByCategory.get(entry.slug).push(entry);
    }
  }

  // 3. Rebuild db/migrated-products.json
  const migratedProducts = [];
  const summary = [];
  const coverHashes = new Set();

  for (const cat of CATEGORIES) {
    const kept = keptByCategory.get(cat.slug) || [];
    for (let i = 0; i < kept.length; i++) {
      const entry = kept[i];
      const idxStr = String(i + 1).padStart(2, "0");
      migratedProducts.push({
        categorySlug: cat.slug,
        imageUrl: `/images/catalog/${cat.slug}/${entry.file}`,
        sku: `ML-${cat.prefix}-${idxStr}`,
        nameHe: `${cat.nameHe} #${idxStr}`,
      });
    }

    const cover = kept[0];
    if (cover) {
      coverHashes.add(cover.hash);
    }
    summary.push({
      slug: cat.slug,
      count: kept.length,
      coverImage: cover ? `/images/catalog/${cat.slug}/${cover.file}` : "NONE",
      hash: cover ? cover.hash.slice(0, 12) : "NONE",
    });
  }

  await fs.writeFile(
    path.join(rootDir, "db", "migrated-products.json"),
    JSON.stringify(migratedProducts, null, 2),
    "utf8"
  );

  console.log(`Deleted ${deletedCount} shared/small/duplicate images.`);
  console.log(`Remaining unique product images: ${migratedProducts.length}`);
  console.log(`Distinct cover hashes: ${coverHashes.size} / ${CATEGORIES.length}\n`);
  console.table(summary);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
