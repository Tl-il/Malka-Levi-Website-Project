"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Save } from "lucide-react";
import type { BlogPostRecord } from "@/lib/blog-db";

const EMPTY_POST: Partial<BlogPostRecord> = {
  title: "",
  slug: "",
  seo_title: "",
  meta_description: "",
  excerpt: "",
  content: "",
  status: "draft",
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPostRecord[]>([]);
  const [editing, setEditing] = useState<Partial<BlogPostRecord> | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/blog", { cache: "no-store" });
      const data = (await res.json()) as { posts?: BlogPostRecord[]; error?: string };
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בטעינת המאמרים." });
        return;
      }
      setPosts(data.posts || []);
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בטעינת המאמרים." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title?.trim() || !editing?.slug?.trim()) {
      setFeedback({ type: "error", text: "נא להזין כותרת ו-slug למאמר." });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בשמירת המאמר." });
        return;
      }
      await fetch("/api/admin/revalidate", { method: "POST" });
      setEditing(null);
      await loadPosts();
      setFeedback({ type: "ok", text: "המאמר נשמר בהצלחה ב-Neon." });
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בשמירת המאמר." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("האם למחוק מאמר זה לצמיתות?")) return;
    const res = await fetch("/api/admin/blog", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
      await fetch("/api/admin/revalidate", { method: "POST" });
      setFeedback({ type: "ok", text: "המאמר נמחק בהצלחה." });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#171321]">ניהול בלוג ומאמרים</h1>
          <p className="text-sm text-slate-600">
            כתיבה, עריכה ופרסום מאמרי תוכן ו-SEO לאתר (נשמר ב-Neon)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_POST })}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>מאמר חדש</span>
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

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-purple-200 bg-white p-6 shadow-md"
        >
          <h2 className="text-lg font-extrabold text-[#171321]">
            {editing.id ? "עריכת מאמר" : "יצירת מאמר חדש"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">כותרת המאמר *</label>
              <input
                type="text"
                required
                value={editing.title || ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">Slug (כתובת URL) *</label>
              <input
                type="text"
                required
                value={editing.slug || ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
                  })
                }
                placeholder="branded-gifts-guide"
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">כותרת SEO</label>
              <input
                type="text"
                value={editing.seo_title || ""}
                onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })}
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">סטטוס</label>
              <select
                value={editing.status || "draft"}
                onChange={(e) =>
                  setEditing({ ...editing, status: e.target.value as "draft" | "published" })
                }
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              >
                <option value="draft">טיוטה</option>
                <option value="published">מפורסם</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">Meta Description</label>
            <input
              type="text"
              value={editing.meta_description || ""}
              onChange={(e) => setEditing({ ...editing, meta_description: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">תקציר</label>
            <textarea
              rows={2}
              value={editing.excerpt || ""}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              className="w-full rounded-xl border border-purple-200 p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">תוכן המאמר</label>
            <textarea
              rows={6}
              value={editing.content || ""}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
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
              <span>{saving ? "שומר..." : "שמור מאמר"}</span>
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-slate-500">טוען מאמרים...</p>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl border border-purple-100 bg-white p-8 text-center text-sm text-slate-500">
            עדיין לא נוצרו מאמרים ב-Neon.
          </div>
        ) : (
          posts.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                      p.status === "published"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {p.status === "published" ? "מפורסם" : "טיוטה"}
                  </span>
                  <span className="font-bold text-[#171321]">{p.title}</span>
                </div>
                <p className="text-xs text-slate-500">/blog/{p.slug}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(p)}
                  aria-label={`עריכת ${p.title}`}
                  className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA]"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  aria-label={`מחיקת ${p.title}`}
                  className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
