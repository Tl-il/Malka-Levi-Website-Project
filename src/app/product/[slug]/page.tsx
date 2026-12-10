import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import {
  getCategoryBySlug,
  getProductBySlug,
  getProductsByCategory,
} from "@/data/catalog";
import { ProductDetailView } from "@/components/catalog/ProductDetailView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "מוצר לא נמצא" };

  return {
    title: `${product.nameHe} (${product.sku})`,
    description: product.shortDescriptionHe,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const cat = getCategoryBySlug(product.categorySlug);
  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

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
    </div>
  );
}
