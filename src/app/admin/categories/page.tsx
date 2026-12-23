"use client";

import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";

interface CategoryRow {
  id?: string;
  slug: string;
  name_he: string;
  h1_he: string;
  seo_title: string;
  seo_description: string;
  intro_he: string;
  cover_image?: string;
  is_active?: boolean;
  display_order: number;
}

const EMPTY_CATEGORY: CategoryRow = {
  slug: "",
  name_he: "",
  h1_he: "",
  seo_title: "",
  seo_description: "",
  intro_he: "",
  cover_image: "",
  is_active: true,
  display_order: 10,
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [editing, setEditing] = useState<CategoryRow | null>(null);
  const [saving, setSaving] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const loadCategories = async () => {
    try {
      const res = await fetch("/api/admin/categories", { cache: "no-store" });
      const data = (await res.json()) as { categories?: CategoryRow[]; error?: string };
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בטעינת הקטגוריות." });
        return;
      }
      setCategories(data.categories || []);
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בטעינת הקטגוריות." });
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.slug.trim() || !editing.name_he.trim()) {
      setFeedback({ type: "error", text: "נא למלא שם קטגוריה ו-Slug." });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בשמירת הקטגוריה." });
        return;
      }
      await fetch("/api/admin/revalidate", { method: "POST" });
      setEditing(null);
      await loadCategories();
      setFeedback({ type: "ok", text: "הקטגוריה נשמרה בהצלחה ב-Neon." });
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בשמירת הקטגוריה." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#171321]">ניהול קטגוריות ו-SEO</h1>
          <p className="text-sm text-slate-600">
            הוספה, עריכה, הסתרה וניהול SEO לכל קטגוריה (נשמר ב-Neon)
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setImgError(false);
            setEditing({ ...EMPTY_CATEGORY, display_order: categories.length + 1 });
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>הוספת קטגוריה</span>
        </button>
      </div>

      {feedback && (
        <p
          role="status"
          className={`rounded-xl px-4 py-2.5 text-sm font-bold ${
            feedback.type === "ok"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {categories.map((c) => (
          <div
            key={c.slug}
            className="flex items-center justify-between rounded-2xl border border-purple-100 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center gap-3">
              {c.cover_image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.cover_image}
                  alt={c.name_he}
                  className="h-12 w-12 rounded-lg border border-purple-100 object-cover"
                />
              )}
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-[#171321]">{c.name_he}</p>
                  {c.is_active === false && (
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                      מוסתר
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500">
                  /{c.slug} | סדר: {c.display_order}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setImgError(false);
                setEditing(c);
              }}
              className="min-h-[40px] rounded-xl border border-purple-200 px-4 text-xs font-bold text-[#4A1D6E] hover:bg-[#F7F4FA]"
            >
              עריכה
            </button>
          </div>
        ))}
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-purple-200 bg-white p-6 shadow-md"
        >
          <h2 className="text-lg font-extrabold text-[#171321]">
            {editing.id ? `עריכת קטגוריה: ${editing.name_he}` : "הוספת קטגוריה חדשה"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">שם קטגוריה *</label>
              <input
                type="text"
                required
                value={editing.name_he}
                onChange={(e) => setEditing({ ...editing, name_he: e.target.value })}
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">Slug (באנגלית) *</label>
              <input
                type="text"
                required
                disabled={Boolean(editing.id)}
                value={editing.slug}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
                  })
                }
                placeholder="new-category"
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm disabled:bg-slate-50"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">כותרת H1</label>
              <input
                type="text"
                value={editing.h1_he}
                onChange={(e) => setEditing({ ...editing, h1_he: e.target.value })}
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">סדר תצוגה</label>
              <input
                type="number"
                value={editing.display_order}
                onChange={(e) =>
                  setEditing({ ...editing, display_order: Number(e.target.value) })
                }
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">קישור לתמונת קטגוריה (URL)</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={editing.cover_image || ""}
                onChange={(e) => {
                  setImgError(false);
                  setEditing({ ...editing, cover_image: e.target.value });
                }}
                placeholder="/images/catalog/..."
                className="min-h-[44px] flex-1 rounded-xl border border-purple-200 px-3 text-sm"
              />
              {editing.cover_image && (
                <button
                  type="button"
                  onClick={() => setEditing({ ...editing, cover_image: "" })}
                  aria-label="הסרת תמונה"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            {editing.cover_image && (
              <div className="mt-2">
                {imgError ? (
                  <p className="text-xs font-bold text-red-600">
                    הקישור לתמונה שבור או לא נטען.
                  </p>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={editing.cover_image}
                    alt={editing.name_he || "תצוגה מקדימה"}
                    onError={() => setImgError(true)}
                    className="h-24 w-24 rounded-xl border border-purple-100 object-contain p-1"
                  />
                )}
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">SEO Title</label>
            <input
              type="text"
              value={editing.seo_title}
              onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">SEO Description</label>
            <textarea
              rows={2}
              value={editing.seo_description}
              onChange={(e) => setEditing({ ...editing, seo_description: e.target.value })}
              className="w-full rounded-xl border border-purple-200 p-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">פסקת מבוא</label>
            <textarea
              rows={3}
              value={editing.intro_he}
              onChange={(e) => setEditing({ ...editing, intro_he: e.target.value })}
              className="w-full rounded-xl border border-purple-200 p-3 text-sm"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-bold">
            <input
              type="checkbox"
              checked={editing.is_active !== false}
              onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
            />
            קטגוריה פעילה ומוצגת באתר
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="min-h-[44px] rounded-xl border border-purple-200 px-4 text-sm font-semibold"
            >
              ביטול
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-5 text-sm font-bold text-white hover:bg-[#351252] disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? "שומר..." : "שמור קטגוריה"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
