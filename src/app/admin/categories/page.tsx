"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

interface CategoryRow {
  id?: string;
  slug: string;
  name_he: string;
  h1_he: string;
  seo_title: string;
  seo_description: string;
  intro_he: string;
  display_order: number;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [editing, setEditing] = useState<CategoryRow | null>(null);
  const [saving, setSaving] = useState(false);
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
    if (!editing) return;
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
      <div>
        <h1 className="text-2xl font-extrabold text-[#171321]">ניהול קטגוריות ו-SEO</h1>
        <p className="text-sm text-slate-600">
          עריכת כותרות, תיאורי SEO וטקסט מבוא לכל קטגוריה (נשמר ב-Neon)
        </p>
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
            <div>
              <p className="font-bold text-[#171321]">{c.name_he}</p>
              <p className="text-xs text-slate-500">/{c.slug}</p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(c)}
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
            עריכת קטגוריה: {editing.name_he}
          </h2>
          <div>
            <label className="mb-1 block text-xs font-bold">שם קטגוריה</label>
            <input
              type="text"
              value={editing.name_he}
              onChange={(e) => setEditing({ ...editing, name_he: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
            />
          </div>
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
