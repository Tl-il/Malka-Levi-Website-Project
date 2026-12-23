import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCmsSql } from "@/lib/cms-db";
import { getMergedStorefrontProducts } from "@/lib/admin-db";
import { ProductCard } from "@/components/catalog/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const sql = await getCmsSql();
    const rows = await sql`SELECT * FROM campaigns WHERE slug = ${slug} AND is_active = true LIMIT 1`;
    if (rows.length === 0) return { title: "קמפיין לא נמצא" };
    const c = rows[0] as { title: string; subtitle: string; seo_title: string; meta_description: string };
    return {
      title: c.seo_title || c.title,
      description: c.meta_description || c.subtitle || c.title,
      alternates: { canonical: `/campaign/${slug}` },
    };
  } catch {
    return { title: "קמפיין" };
  }
}

export default async function CampaignPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sql = await getCmsSql();
  const rows = await sql`SELECT * FROM campaigns WHERE slug = ${slug} AND is_active = true LIMIT 1`;
  if (rows.length === 0) notFound();
  const campaign = rows[0] as { title: string; subtitle: string; product_slugs: string[] };
  const allProducts = await getMergedStorefrontProducts();
  const slugs = new Set(campaign.product_slugs || []);
  const products = slugs.size > 0 ? allProducts.filter((p) => slugs.has(p.slug)) : allProducts.slice(0, 8);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-[#171321]">{campaign.title}</h1>
      {campaign.subtitle && <p className="mt-2 text-base text-slate-600">{campaign.subtitle}</p>}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
