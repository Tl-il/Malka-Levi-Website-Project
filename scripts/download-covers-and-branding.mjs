import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const COVERS = [
  {
    slug: "office-accessories",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/image008+%282%29-1920w.jpg",
  },
  {
    slug: "textile-workwear",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/WhatsApp+Image+2023-07-02+at+17.03.50-1920w.jpeg",
  },
  {
    slug: "bottles-mugs",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/WhatsApp+Image+2023-07-02+at+16.56.13-1920w.jpeg",
  },
  {
    slug: "usb-electronics",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/4983-1920w.jpg",
  },
  {
    slug: "keychains",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/WhatsApp+Image+2023-07-02+at+17.04.20-1920w.jpeg",
  },
  {
    slug: "bags-luggage",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/WhatsApp+Image+2023-07-02+at+16.53.03-1920w.jpeg",
  },
  {
    slug: "coolers",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/WhatsApp+Image+2023-07-02+at+17.57.26-1920w.jpeg",
  },
  {
    slug: "misc-gifts",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/1be4cc26-52d3-481f-bb84-c686dd9bd549-1920w.jpg",
  },
];

const BRANDING = [
  {
    name: "laser-engraving",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/WhatsApp+Image+2023-07-02+at+16.59.31-1920w.jpeg",
  },
  {
    name: "dtf-screen-print",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/4317-6-1920w.jpg",
  },
  {
    name: "embroidery",
    url: "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/WhatsApp+Image+2023-07-02+at+17.03.50-1920w.jpeg",
  },
];

async function downloadAndSave(url, outPath) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(outPath);
}

async function main() {
  const rootDir = process.cwd();
  const coversDir = path.join(rootDir, "public", "images", "covers");
  const brandingDir = path.join(rootDir, "public", "images", "branding");
  await fs.mkdir(coversDir, { recursive: true });
  await fs.mkdir(brandingDir, { recursive: true });

  for (const item of COVERS) {
    const outPath = path.join(coversDir, `${item.slug}.webp`);
    await downloadAndSave(item.url, outPath);
    console.log(`✓ Saved public/images/covers/${item.slug}.webp`);
  }

  for (const item of BRANDING) {
    const outPath = path.join(brandingDir, `${item.name}.webp`);
    await downloadAndSave(item.url, outPath);
    console.log(`✓ Saved public/images/branding/${item.name}.webp`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
