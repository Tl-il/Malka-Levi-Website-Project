import { NextResponse } from "next/server";
import { getCmsSql, logAudit } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const entity = searchParams.get("entity");
    const sql = await getCmsSql();

    switch (entity) {
      case "home_sections": {
        const rows = await sql`SELECT * FROM home_sections ORDER BY sort_order ASC`;
        return NextResponse.json({ items: rows });
      }
      case "static_pages": {
        const rows = await sql`SELECT * FROM static_pages ORDER BY slug ASC`;
        return NextResponse.json({ items: rows });
      }
      case "navigation_items": {
        const rows = await sql`SELECT * FROM navigation_items ORDER BY location ASC, sort_order ASC`;
        return NextResponse.json({ items: rows });
      }
      case "media_assets": {
        const rows = await sql`SELECT * FROM media_assets ORDER BY created_at DESC`;
        return NextResponse.json({ items: rows });
      }
      case "redirects": {
        const rows = await sql`SELECT * FROM redirects ORDER BY created_at DESC`;
        return NextResponse.json({ items: rows });
      }
      case "faqs": {
        const rows = await sql`SELECT * FROM faqs ORDER BY sort_order ASC`;
        return NextResponse.json({ items: rows });
      }
      case "trust_items": {
        const rows = await sql`SELECT * FROM trust_items ORDER BY sort_order ASC`;
        return NextResponse.json({ items: rows });
      }
      case "audit": {
        const rows = await sql`SELECT * FROM admin_audit_log ORDER BY created_at DESC LIMIT 100`;
        return NextResponse.json({ items: rows });
      }
      case "campaigns": {
        const rows = await sql`SELECT * FROM campaigns ORDER BY slug ASC`;
        return NextResponse.json({ items: rows });
      }
      case "kits": {
        const rows = await sql`SELECT * FROM product_kits ORDER BY sort_order ASC`;
        return NextResponse.json({ items: rows });
      }
      case "proposals": {
        const rows = await sql`SELECT * FROM client_proposals ORDER BY created_at DESC`;
        return NextResponse.json({ items: rows });
      }
      case "presets": {
        const rows = await sql`SELECT * FROM site_presets ORDER BY name_he ASC`;
        return NextResponse.json({ items: rows });
      }
      case "search_logs": {
        const rows = await sql`
          SELECT query, COUNT(*)::int AS count, MAX(created_at) AS last_searched
          FROM search_logs
          WHERE results_count = 0
          GROUP BY query
          ORDER BY count DESC
          LIMIT 50
        `;
        return NextResponse.json({ items: rows });
      }
      default:
        return NextResponse.json({ error: "ישות לא מוכרת" }, { status: 400 });
    }
  } catch (err) {
    console.error("[/api/admin/cms GET] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בטעינת הנתונים" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { entity, data } = body as { entity: string; data: Record<string, unknown> };
    const sql = await getCmsSql();

    if (entity === "static_pages") {
      await sql`
        INSERT INTO static_pages (slug, title, seo_title, meta_description, content_md, is_published, updated_at)
        VALUES (${String(data.slug)}, ${String(data.title)}, ${String(data.seo_title || "")}, ${String(data.meta_description || "")}, ${String(data.content_md || "")}, ${data.is_published !== false}, NOW())
        ON CONFLICT (slug) DO UPDATE SET
          title = EXCLUDED.title,
          seo_title = EXCLUDED.seo_title,
          meta_description = EXCLUDED.meta_description,
          content_md = EXCLUDED.content_md,
          is_published = EXCLUDED.is_published,
          updated_at = NOW()
      `;
      await logAudit("static_pages", String(data.slug), "upsert", `עודכן עמוד ${String(data.title)}`);
      return NextResponse.json({ ok: true });
    }

    if (entity === "navigation_items") {
      await sql`
        INSERT INTO navigation_items (location, label_he, url, open_new_tab, sort_order, is_active)
        VALUES (${String(data.location || "header")}, ${String(data.label_he)}, ${String(data.url)}, ${Boolean(data.open_new_tab)}, ${Number(data.sort_order) || 0}, ${data.is_active !== false})
      `;
      await logAudit("navigation_items", String(data.label_he), "create", `נוסף קישור תפריט: ${String(data.label_he)}`);
      return NextResponse.json({ ok: true });
    }

    if (entity === "media_assets") {
      await sql`
        INSERT INTO media_assets (filename, url_or_data, alt_he, tags_json)
        VALUES (${String(data.filename)}, ${String(data.url_or_data)}, ${String(data.alt_he || "")}, ${JSON.stringify(data.tags_json || [])}::jsonb)
      `;
      await logAudit("media_assets", String(data.filename), "create", `הועלה קובץ מדיה: ${String(data.filename)}`);
      return NextResponse.json({ ok: true });
    }

    if (entity === "redirects") {
      await sql`
        INSERT INTO redirects (source_path, target_path, status_code, is_active)
        VALUES (${String(data.source_path)}, ${String(data.target_path)}, ${Number(data.status_code) || 301}, ${data.is_active !== false})
        ON CONFLICT (source_path) DO UPDATE SET
          target_path = EXCLUDED.target_path,
          status_code = EXCLUDED.status_code,
          is_active = EXCLUDED.is_active
      `;
      await logAudit("redirects", String(data.source_path), "upsert", `נשמרה הפניה: ${String(data.source_path)} -> ${String(data.target_path)}`);
      return NextResponse.json({ ok: true });
    }

    if (entity === "faqs") {
      if (data.id && /^[0-9a-f-]{36}$/i.test(String(data.id))) {
        await sql`
          UPDATE faqs SET
            question = ${String(data.question)},
            answer = ${String(data.answer)},
            page_scope = ${String(data.page_scope || "all")},
            sort_order = ${Number(data.sort_order) || 0}
          WHERE id = ${String(data.id)}::uuid
        `;
        await logAudit("faqs", String(data.id), "update", `עודכנה שאלה נפוצה`);
      } else {
        await sql`
          INSERT INTO faqs (question, answer, page_scope, sort_order, is_active)
          VALUES (${String(data.question)}, ${String(data.answer)}, ${String(data.page_scope || "all")}, ${Number(data.sort_order) || 0}, ${data.is_active !== false})
        `;
        await logAudit("faqs", String(data.question), "create", `נוספה שאלה נפוצה`);
      }
      return NextResponse.json({ ok: true });
    }

    if (entity === "campaigns") {
      await sql`
        INSERT INTO campaigns (slug, title, subtitle, banner_image, product_slugs, is_active, seo_title, meta_description, whatsapp_prefill)
        VALUES (${String(data.slug)}, ${String(data.title)}, ${String(data.subtitle || "")}, ${String(data.banner_image || "")}, ${JSON.stringify(data.product_slugs || [])}::jsonb, ${data.is_active !== false}, ${String(data.seo_title || "")}, ${String(data.meta_description || "")}, ${String(data.whatsapp_prefill || "")})
        ON CONFLICT (slug) DO UPDATE SET
          title = EXCLUDED.title,
          subtitle = EXCLUDED.subtitle,
          banner_image = EXCLUDED.banner_image,
          product_slugs = EXCLUDED.product_slugs,
          is_active = EXCLUDED.is_active,
          seo_title = EXCLUDED.seo_title,
          meta_description = EXCLUDED.meta_description,
          whatsapp_prefill = EXCLUDED.whatsapp_prefill
      `;
      await logAudit("campaigns", String(data.slug), "upsert", `נשמר קמפיין: ${String(data.title)}`);
      return NextResponse.json({ ok: true });
    }

    if (entity === "kits") {
      await sql`
        INSERT INTO product_kits (slug, name_he, short_desc_he, cover_image, product_slugs, badge_he, is_active, sort_order)
        VALUES (${String(data.slug)}, ${String(data.name_he)}, ${String(data.short_desc_he || "")}, ${String(data.cover_image || "")}, ${JSON.stringify(data.product_slugs || [])}::jsonb, ${String(data.badge_he || "")}, ${data.is_active !== false}, ${Number(data.sort_order) || 0})
        ON CONFLICT (slug) DO UPDATE SET
          name_he = EXCLUDED.name_he,
          short_desc_he = EXCLUDED.short_desc_he,
          cover_image = EXCLUDED.cover_image,
          product_slugs = EXCLUDED.product_slugs,
          badge_he = EXCLUDED.badge_he,
          is_active = EXCLUDED.is_active,
          sort_order = EXCLUDED.sort_order
      `;
      await logAudit("kits", String(data.slug), "upsert", `נשמר מארז: ${String(data.name_he)}`);
      return NextResponse.json({ ok: true });
    }

    if (entity === "proposals") {
      const token = String(data.token || Math.random().toString(36).slice(2, 10));
      await sql`
        INSERT INTO client_proposals (token, client_name, intro_note_he, product_slugs, is_active)
        VALUES (${token}, ${String(data.client_name)}, ${String(data.intro_note_he || "")}, ${JSON.stringify(data.product_slugs || [])}::jsonb, ${data.is_active !== false})
        ON CONFLICT (token) DO UPDATE SET
          client_name = EXCLUDED.client_name,
          intro_note_he = EXCLUDED.intro_note_he,
          product_slugs = EXCLUDED.product_slugs,
          is_active = EXCLUDED.is_active
      `;
      await logAudit("proposals", token, "upsert", `נוצרה/עודכנה הצעה פרטית ללקוח: ${String(data.client_name)}`);
      return NextResponse.json({ ok: true, token });
    }

    if (entity === "presets") {
      await sql`
        INSERT INTO site_presets (name_he, hero_title, hero_subtitle, accent_color, is_active_preset)
        VALUES (${String(data.name_he)}, ${String(data.hero_title || "")}, ${String(data.hero_subtitle || "")}, ${String(data.accent_color || "#4A1D6E")}, ${Boolean(data.is_active_preset)})
      `;
      await logAudit("presets", String(data.name_he), "create", `נשמר מצב עונתי: ${String(data.name_he)}`);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "ישות לא מוכרת" }, { status: 400 });
  } catch (err) {
    console.error("[/api/admin/cms POST] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "שגיאה בשמירת הנתונים" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { entity, id } = (await req.json()) as { entity: string; id: string };
    const sql = await getCmsSql();
    if (entity === "navigation_items") await sql`DELETE FROM navigation_items WHERE id = ${id}::uuid`;
    else if (entity === "media_assets") await sql`DELETE FROM media_assets WHERE id = ${id}::uuid`;
    else if (entity === "redirects") await sql`DELETE FROM redirects WHERE id = ${id}::uuid`;
    else if (entity === "faqs") await sql`DELETE FROM faqs WHERE id = ${id}::uuid`;
    else if (entity === "campaigns") await sql`DELETE FROM campaigns WHERE id = ${id}::uuid`;
    else if (entity === "kits") await sql`DELETE FROM product_kits WHERE id = ${id}::uuid`;
    else if (entity === "proposals") await sql`DELETE FROM client_proposals WHERE id = ${id}::uuid`;
    else if (entity === "presets") await sql`DELETE FROM site_presets WHERE id = ${id}::uuid`;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/admin/cms DELETE] error:", err);
    return NextResponse.json({ error: "שגיאה במחיקה" }, { status: 500 });
  }
}
