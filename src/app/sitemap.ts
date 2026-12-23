import type { MetadataRoute } from "next";
import { SITE_CONFIG, LEGACY_CATEGORIES } from "@/data/site-config";
import { getAllProducts } from "@/data/catalog";
import { getPublishedBlogPostsFromNeon } from "@/lib/blog-db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/catalog`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/accessibility`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = LEGACY_CATEGORIES.map((c) => ({
    url: `${base}/catalog/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const productRoutes: MetadataRoute.Sitemap = getAllProducts().map((p) => ({
    url: `${base}/product/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPublishedBlogPostsFromNeon();
    blogRoutes = posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at || now),
      changeFrequency: "weekly",
      priority: 0.65,
    }));
  } catch {
    blogRoutes = [];
  }

  let campaignRoutes: MetadataRoute.Sitemap = [];
  try {
    const { getCmsSql } = await import("@/lib/cms-db");
    const sql = await getCmsSql();
    const campaigns = (await sql`
      SELECT slug FROM campaigns WHERE is_active = true
    `) as Array<{ slug: string }>;
    campaignRoutes = campaigns.map((c) => ({
      url: `${base}/campaign/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    }));
  } catch {
    campaignRoutes = [];
  }

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes, ...campaignRoutes];
}
