"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

interface StaticPageRow {
  slug: string;
  title: string;
  seo_title: string;
  meta_description: string;
  content_md: string;
  is_published: boolean;
}

const DEFAULT_PAGES: StaticPageRow[] = [
  { slug: "about", title: "אודות מלכה לוי", seo_title: "", meta_description: "", content_md: "", is_published: true },
  { slug: "contact", title: "צור קשר", seo_title: "", meta_description: "", content_md: "", is_published: true },
  { slug: "privacy-policy", title: "מדיניות פרטיות", seo_title: "", meta_description: "", content_md: "", is_published: true },
  { slug: "terms", title: "תנאי שימוש", seo_title: "", meta_description: "", content_md: "", is_published: true },
  { slug: "accessibility", title: "הצהרת נגישות", seo_title: "", meta_description: "", content_md: "", is_published: true },
];

export default function AdminPagesManager() {
  const [pages, setPages] = useState<StaticPageRow[]>(DEFAULT_PAGES);
  const [editing, setEditing] = useState<StaticPageRow | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/cms?entity=static_pages", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: StaticPageRow[] }) => {
        if (d.items && d.items.length > 0) {
          const bySlug = new Map(d.items.map((p) => [p.slug, p]));
          setPages(DEFAULT_PAGES.map((dp) => bySlug.get(dp.slug) || dp));
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "static_pages", data: editing }),
    });
    if (res.ok) {
      setPages((prev) => prev.map((p) => (p.slug === editing.slug ? editing : p)));
      setEditing(null);
      setFeedback("העמוד נשמר בהצלחה ב-Neon.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#171321]">ניהול עמודים ותוכן</h1>
        <p className="text-sm text-slate-600">עריכת תוכן ו-SEO לעמודים הקבועים באתר (Neon)</p>
      </div>
      {feedback && (
        <p className="rounded-xl bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
          {feedback}
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {pages.map((p) => (
          <div
            key={p.slug}
            className="flex items-center justify-between rounded-2xl border border-purple-100 bg-white p-4 shadow-xs"
          >
            <div>
              <p className="font-bold text-[#171321]">{p.title}</p>
              <p className="text-xs text-slate-500">/{p.slug}</p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(p)}
              className="min-h-[38px] rounded-xl border border-purple-200 px-3 text-xs font-bold text-[#4A1D6E]"
            >
              עריכה
            </button>
          </div>
        ))}
      </div>
      {editing && (
        <form onSubmit={handleSave} className="space-y-4 rounded-2xl border border-purple-200 bg-white p-6 shadow-md">
          <h2 className="text-lg font-extrabold">עריכת עמוד: /{editing.slug}</h2>
          <input
            type="text"
            value={editing.title}
            onChange={(e) => setEditing({ ...editing, title: e.target.value })}
            placeholder="כותרת העמוד"
            className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
          />
          <input
            type="text"
            value={editing.seo_title}
            onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })}
            placeholder="SEO Title"
            className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
          />
          <textarea
            rows={5}
            value={editing.content_md}
            onChange={(e) => setEditing({ ...editing, content_md: e.target.value })}
            placeholder="תוכן העמוד..."
            className="w-full rounded-xl border border-purple-200 p-3 text-sm"
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setEditing(null)} className="min-h-[44px] rounded-xl border px-4 text-sm">
              ביטול
            </button>
            <button type="submit" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-5 text-sm font-bold text-white">
              <Save className="h-4 w-4" /> שמור
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
