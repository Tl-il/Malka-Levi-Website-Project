import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCmsSql } from "@/lib/cms-db";
import { getMergedStorefrontProducts } from "@/lib/admin-db";
import { ProductCard } from "@/components/catalog/ProductCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "הצעה פרטית ללקוח",
  robots: { index: false, follow: false },
};

export default async function ClientProposalPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const sql = await getCmsSql();
  const rows = await sql`SELECT * FROM client_proposals WHERE token = ${token} AND is_active = true LIMIT 1`;
  if (rows.length === 0) notFound();
  const proposal = rows[0] as { client_name: string; intro_note_he: string; product_slugs: string[] };
  await sql`UPDATE client_proposals SET view_count = view_count + 1 WHERE token = ${token}`;

  const allProducts = await getMergedStorefrontProducts();
  const slugs = new Set(proposal.product_slugs || []);
  const products = slugs.size > 0 ? allProducts.filter((p) => slugs.has(p.slug)) : allProducts.slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
        <p className="text-xs font-bold text-[#4A1D6E]">חדר תצוגה פרטי</p>
        <h1 className="mt-1 text-2xl font-extrabold text-[#171321]">
          הצעה מותאמת עבור: {proposal.client_name}
        </h1>
        {proposal.intro_note_he && (
          <p className="mt-2 text-sm text-slate-600">{proposal.intro_note_he}</p>
        )}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
