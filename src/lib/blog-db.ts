import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { getEnvVar } from "./env";

export interface BlogPostRecord {
  id: string;
  slug: string;
  title: string;
  seo_title: string;
  meta_description: string;
  excerpt: string;
  content: string;
  status: "draft" | "published";
  created_at: string;
  updated_at: string;
}

async function getSql(): Promise<NeonQueryFunction<false, false> | null> {
  const url = (await getEnvVar("DATABASE_URL"))?.trim();
  if (!url) return null;
  return neon(url);
}

async function ensureBlogTable(sql: NeonQueryFunction<false, false>) {
  await sql`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      seo_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function getAllBlogPostsFromNeon(): Promise<BlogPostRecord[]> {
  const sql = await getSql();
  if (!sql) return [];
  await ensureBlogTable(sql);
  const rows = await sql`SELECT * FROM blog_posts ORDER BY created_at DESC`;
  return rows as BlogPostRecord[];
}

export async function getPublishedBlogPostsFromNeon(): Promise<BlogPostRecord[]> {
  const sql = await getSql();
  if (!sql) return [];
  await ensureBlogTable(sql);
  const rows = await sql`
    SELECT * FROM blog_posts
    WHERE status = 'published'
    ORDER BY created_at DESC
  `;
  return rows as BlogPostRecord[];
}

export async function upsertBlogPostInNeon(input: {
  id?: string;
  slug: string;
  title: string;
  seo_title?: string;
  meta_description?: string;
  excerpt?: string;
  content?: string;
  status?: "draft" | "published";
}): Promise<BlogPostRecord> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureBlogTable(sql);

  if (input.id && /^[0-9a-f-]{36}$/i.test(input.id)) {
    const rows = await sql`
      UPDATE blog_posts SET
        slug = ${input.slug.trim()},
        title = ${input.title.trim()},
        seo_title = ${input.seo_title || ""},
        meta_description = ${input.meta_description || ""},
        excerpt = ${input.excerpt || ""},
        content = ${input.content || ""},
        status = ${input.status || "draft"},
        updated_at = NOW()
      WHERE id = ${input.id}::uuid
      RETURNING *
    `;
    if (rows.length > 0) return rows[0] as BlogPostRecord;
  }

  const rows = await sql`
    INSERT INTO blog_posts (
      slug, title, seo_title, meta_description, excerpt, content, status, updated_at
    ) VALUES (
      ${input.slug.trim()},
      ${input.title.trim()},
      ${input.seo_title || ""},
      ${input.meta_description || ""},
      ${input.excerpt || ""},
      ${input.content || ""},
      ${input.status || "draft"},
      NOW()
    )
    ON CONFLICT (slug) DO UPDATE SET
      title = EXCLUDED.title,
      seo_title = EXCLUDED.seo_title,
      meta_description = EXCLUDED.meta_description,
      excerpt = EXCLUDED.excerpt,
      content = EXCLUDED.content,
      status = EXCLUDED.status,
      updated_at = NOW()
    RETURNING *
  `;
  return rows[0] as BlogPostRecord;
}

export async function deleteBlogPostFromNeon(id: string): Promise<void> {
  const sql = await getSql();
  if (!sql) throw new Error("DATABASE_URL לא מוגדר");
  await ensureBlogTable(sql);
  await sql`DELETE FROM blog_posts WHERE id = ${id}::uuid`;
}
