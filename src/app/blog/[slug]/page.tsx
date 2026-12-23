import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getPublishedBlogPostsFromNeon } from "@/lib/blog-db";
import { SITE_CONFIG } from "@/data/site-config";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getPublishedBlogPostsFromNeon();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "מאמר לא נמצא" };

  const title = post.seo_title || post.title;
  const description = post.meta_description || post.excerpt || post.title;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      url: `/blog/${post.slug}`,
      title,
      description,
      images: [
        {
          url: "/images/brand/hero-office.webp",
          width: 1200,
          height: 630,
          alt: `${post.title} - ${SITE_CONFIG.businessNameHe}`,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = await getPublishedBlogPostsFromNeon();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#4A1D6E] hover:underline"
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
        <span>חזרה לכל המאמרים</span>
      </Link>

      <h1 className="text-3xl font-extrabold leading-tight text-[#171321] sm:text-4xl">
        {post.title}
      </h1>

      {post.excerpt && (
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{post.excerpt}</p>
      )}

      <div className="mt-8 space-y-4 whitespace-pre-line text-base leading-relaxed text-[#171321]">
        {post.content}
      </div>
    </article>
  );
}
