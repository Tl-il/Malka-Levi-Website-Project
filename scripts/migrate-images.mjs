import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BASE_URL = "https://www.malka-levi.co.il";
const LOGO_URL =
  "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/%D7%9C%D7%95%D7%92%D7%95-156w.png";

const CATEGORIES = [
  { path: "/אביזרי-שולחן", slug: "office-accessories", prefix: "OFF", nameHe: "אביזרי שולחן ומשרד", target: 22 },
  { path: "/חולצות-וכובעים", slug: "textile-workwear", prefix: "TEX", nameHe: "טקסטיל ובגדי עבודה", target: 30 },
  { path: "/בקבוקים-וכוסות", slug: "bottles-mugs", prefix: "BOT", nameHe: "בקבוק / כוס ממותגת", target: 12 },
  { path: "/מוצרי-usb", slug: "usb-electronics", prefix: "USB", nameHe: "מוצר USB / אלקטרוניקה", target: 43 },
  { path: "/מחזיקי-מפתחות", slug: "keychains", prefix: "KEY", nameHe: "מחזיק מפתחות ממותג", target: 6 },
  { path: "/תיקים-ומזוודות", slug: "bags-luggage", prefix: "BAG", nameHe: "תיק / מזוודה ממותגת", target: 32 },
  { path: "/צידניות", slug: "coolers", prefix: "CLR", nameHe: "צידנית ממותגת", target: 8 },
  { path: "/שונות", slug: "misc-gifts", prefix: "MSC", nameHe: "מתנה ממותגת", target: 25 },
];

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

async function fetchHtml(url) {
  const res = await fetch(encodeURI(url), {
    headers: { "User-Agent": USER_AGENT, Accept: "text/html,application/xhtml+xml" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return res.text();
}

function pickBestFromSrcset(srcset) {
  if (!srcset) return null;
  const parts = srcset
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((entry) => {
      const [url, size] = entry.split(/\s+/);
      const num = size ? parseInt(size.replace(/[^\d]/g, ""), 10) || 0 : 0;
      return { url, num };
    });
  parts.sort((a, b) => b.num - a.num);
  return parts[0]?.url || null;
}

function normalizeUrl(raw) {
  if (!raw) return null;
  let u = raw.trim().replace(/&amp;/g, "&");
  if (u.startsWith("data:") || u.startsWith("blob:")) return null;
  if (u.startsWith("//")) u = "https:" + u;
  else if (u.startsWith("/")) u = BASE_URL + u;
  if (!u.startsWith("http")) return null;
  return u;
}

function isExcludedImage(url) {
  const lower = url.toLowerCase();
  if (
    lower.includes("%d7%9c%d7%95%d7%92%d7%95") ||
    lower.includes("לוגו") ||
    lower.includes("logo") ||
    lower.includes("favicon") ||
    lower.includes("icon") ||
    lower.includes("facebook") ||
    lower.includes("whatsapp") ||
    lower.includes("waze") ||
    lower.includes("pixel") ||
    lower.includes("1x1") ||
    lower.endsWith(".svg")
  ) {
    return true;
  }
  return false;
}

function extractImageUrls(html) {
  const byBaseId = new Map();
  const cdnRegex = /https?:\/\/(?:l?irp\.cdn-website\.com)\/[^\s"'<>\\)]+\.(?:png|jpe?g|webp)(?:\?[^\s"'<>\\)]*)?/gi;
  const matches = html.match(cdnRegex) || [];

  for (const raw of matches) {
    const url = normalizeUrl(raw);
    if (!url || isExcludedImage(url)) continue;

    // Extract width suffix like -1920w or -640w to deduplicate by base image ID
    const widthMatch = url.match(/-(\d+)w(?=\.[a-z]+(?:\?|$))/i);
    const width = widthMatch ? parseInt(widthMatch[1], 10) : 9999;
    const baseId = url
      .replace(/-\d+w(?=\.[a-z]+(?:\?|$))/i, "")
      .replace(/\?.*$/, "");

    const existing = byBaseId.get(baseId);
    if (!existing || width > existing.width) {
      byBaseId.set(baseId, { url, width });
    }
  }

  return [...byBaseId.values()].map((entry) => entry.url);
}

async function downloadBuffer(url) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${url}`);
  const arr = await res.arrayBuffer();
  return Buffer.from(arr);
}

async function main() {
  const rootDir = process.cwd();
  const brandDir = path.join(rootDir, "public", "images", "brand");
  await fs.mkdir(brandDir, { recursive: true });

  // 1. Download official ML logo
  try {
    const logoBuf = await downloadBuffer(LOGO_URL);
    await sharp(logoBuf).png().toFile(path.join(brandDir, "logo-ml.png"));
    console.log("✓ Saved public/images/brand/logo-ml.png");
  } catch (err) {
    console.error("✗ Failed to download logo:", err.message);
  }

  // 2. Download Hero image from homepage
  try {
    const homeHtml = await fetchHtml(BASE_URL);
    const homeImages = extractImageUrls(homeHtml);
    const heroCandidate = homeImages[0];
    if (heroCandidate) {
      const heroBuf = await downloadBuffer(heroCandidate);
      await sharp(heroBuf)
        .resize({ width: 1400, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(brandDir, "hero-office.webp"));
      console.log("✓ Saved public/images/brand/hero-office.webp");
    } else {
      console.warn("⚠ No hero candidate found on homepage");
    }
  } catch (err) {
    console.error("✗ Failed to download hero image:", err.message);
  }

  // 3. Migrate 8 category galleries
  const migratedProducts = [];
  const report = [];

  for (const cat of CATEGORIES) {
    const catDir = path.join(rootDir, "public", "images", "catalog", cat.slug);
    await fs.mkdir(catDir, { recursive: true });

    let count = 0;
    try {
      const html = await fetchHtml(`${BASE_URL}${cat.path}`);
      const imageUrls = extractImageUrls(html);

      for (const imgUrl of imageUrls) {
        try {
          const buf = await downloadBuffer(imgUrl);
          const meta = await sharp(buf).metadata();
          // Skip tiny decorative images (< 120px)
          if ((meta.width || 0) < 120 || (meta.height || 0) < 120) {
            continue;
          }

          count += 1;
          const idxStr = String(count).padStart(2, "0");
          const filename = `${cat.slug}-${idxStr}.webp`;
          const outPath = path.join(catDir, filename);

          await sharp(buf)
            .resize({ width: 1200, withoutEnlargement: true })
            .webp({ quality: 82 })
            .toFile(outPath);

          migratedProducts.push({
            categorySlug: cat.slug,
            imageUrl: `/images/catalog/${cat.slug}/${filename}`,
            sku: `ML-${cat.prefix}-${idxStr}`,
            nameHe: `${cat.nameHe} #${idxStr}`,
          });
        } catch {
          // Skip unreadable/corrupt image
        }
      }
    } catch (err) {
      console.error(`✗ Error fetching category ${cat.slug}:`, err.message);
    }

    report.push({ category: cat.slug, count, target: cat.target });
    console.log(`✓ ${cat.slug}: ${count} / ${cat.target} images`);
  }

  const dbDir = path.join(rootDir, "db");
  await fs.mkdir(dbDir, { recursive: true });
  await fs.writeFile(
    path.join(dbDir, "migrated-products.json"),
    JSON.stringify(migratedProducts, null, 2),
    "utf8"
  );

  console.log("\n=== Migration Summary vs Targets ===");
  let total = 0;
  let totalTarget = 0;
  for (const r of report) {
    console.log(`- ${r.category}: ${r.count} / ${r.target}`);
    total += r.count;
    totalTarget += r.target;
  }
  console.log(`Total: ${total} / ${totalTarget} product images saved to db/migrated-products.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
