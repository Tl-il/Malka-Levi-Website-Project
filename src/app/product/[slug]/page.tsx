import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { getCategoryBySlug } from "@/data/catalog";
import { getMergedStorefrontProducts } from "@/lib/admin-db";

export const dynamic = "force-dynamic";
import { ProductDetailView } from "@/components/catalog/ProductDetailView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const allProducts = await getMergedStorefrontProducts();
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) return { title: "מוצר לא נמצא" };

  const cat = getCategoryBySlug(product.categorySlug);
  const categoryLabel = cat ? ` | ${cat.nameHe}` : "";
  const title = `${product.nameHe}${categoryLabel}`;
  const rawDescription =
    product.metaDescriptionHe ||
    `${product.nameHe} מבית מלכה לוי, מתאים למיתוג עם לוגו לעסקים וארגונים מקטגוריית ${cat?.nameHe || "מוצרי פרסום"}. בקשו הצעת מחיר מהירה.`;
  const description =
    rawDescription.length > 155
      ? `${rawDescription.slice(0, 152).trimEnd()}...`
      : rawDescription;

  const primaryImage = product.images[0]?.url;

  return {
    title,
    description,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      url: `/product/${product.slug}`,
      title,
      description,
      images: primaryImage
        ? [
            {
              url: primaryImage,
              alt: product.nameHe,
            },
          ]
        : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allProducts = await getMergedStorefrontProducts();
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const cat = getCategoryBySlug(product.categorySlug);
  const related = allProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, 4);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "דף הבית",
        item: `${SITE_CONFIG.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "קטלוג",
        item: `${SITE_CONFIG.domain}/catalog`,
      },
      ...(cat
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: cat.nameHe,
              item: `${SITE_CONFIG.domain}/catalog/${cat.slug}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: cat ? 4 : 3,
        name: product.nameHe,
        item: `${SITE_CONFIG.domain}/product/${product.slug}`,
      },
    ],
  };

  const primaryImage = product.images[0]?.url ?? "/images/brand/hero-office.webp";
  const productUrl = `${SITE_CONFIG.domain}/product/${product.slug}`;
  const imageUrl = primaryImage.startsWith("http")
    ? primaryImage
    : `${SITE_CONFIG.domain}${primaryImage}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: product.nameHe,
    description: product.shortDescriptionHe,
    image: imageUrl,
    url: productUrl,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_CONFIG.businessNameHe,
      url: SITE_CONFIG.domain,
    },
  };

  return (
    <div className="bg-[#FAFAFC] py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <nav aria-label="פירורי לחם" className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#4A1D6E]">
            דף הבית
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/catalog" className="hover:text-[#4A1D6E]">
            קטלוג
          </Link>
          {cat && (
            <>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href={`/catalog/${cat.slug}`} className="hover:text-[#4A1D6E]">
                {cat.nameHe}
              </Link>
            </>
          )}
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-bold text-[#4A1D6E]">{product.nameHe}</span>
        </nav>

        <ProductDetailView product={product} relatedProducts={related} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </div>
  );
}
