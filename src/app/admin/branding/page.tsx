"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Save } from "lucide-react";
import type { BrandingMethodRecord } from "@/lib/branding-db";

const EMPTY_METHOD: Partial<BrandingMethodRecord> = {
  key: "",
  label_he: "",
  short_desc_he: "",
  image_url: "",
  showcase_product_slugs: [],
  show_in_showcase: true,
  sort_order: 10,
  is_active: true,
};

export default function AdminBrandingPage() {
  const [methods, setMethods] = useState<BrandingMethodRecord[]>([]);
  const [editing, setEditing] = useState<Partial<BrandingMethodRecord> | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const loadMethods = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/branding", { cache: "no-store" });
      const data = (await res.json()) as { methods?: BrandingMethodRecord[]; error?: string };
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בטעינת שיטות המיתוג." });
        return;
      }
      setMethods(data.methods || []);
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בטעינת שיטות המיתוג." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMethods();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.key?.trim() || !editing?.label_he?.trim()) {
      setFeedback({ type: "error", text: "נא למלא מפתח ושם בעברית." });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/branding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בשמירת שיטת המיתוג." });
        return;
      }
      await fetch("/api/admin/revalidate", { method: "POST" });
      setEditing(null);
      await loadMethods();
      setFeedback({ type: "ok", text: "שיטת המיתוג נשמרה בהצלחה ב-Neon." });
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בשמירה." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("האם למחוק שיטת מיתוג זו?")) return;
    const res = await fetch("/api/admin/branding", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setMethods((prev) => prev.filter((m) => m.id !== id));
      setFeedback({ type: "ok", text: "שיטת המיתוג נמחקה." });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#171321]">ניהול שיטות מיתוג והדפסה</h1>
          <p className="text-sm text-slate-600">
            שליטה בשיטות המיתוג בטפסי המוצרים ובסקשן &quot;מהלוגו שלך למוצר ביד&quot; (Neon)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_METHOD, sort_order: methods.length + 1 })}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>שיטת מיתוג חדשה</span>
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
            {editing.id ? `עריכת שיטה: ${editing.label_he}` : "הוספת שיטת מיתוג חדשה"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold">שם בעברית *</label>
              <input
                type="text"
                required
                value={editing.label_he || ""}
                onChange={(e) => setEditing({ ...editing, label_he: e.target.value })}
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">מפתח (באנגלית) *</label>
              <input
                type="text"
                required
                disabled={Boolean(editing.id)}
                value={editing.key || ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    key: e.target.value.toLowerCase().replace(/[^a-z0-9_]+/g, "_"),
                  })
                }
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">סדר תצוגה</label>
              <input
                type="number"
                value={editing.sort_order ?? 0}
                onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">תיאור קצר</label>
            <input
              type="text"
              value={editing.short_desc_he || ""}
              onChange={(e) => setEditing({ ...editing, short_desc_he: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-xs font-bold">
              <input
                type="checkbox"
                checked={editing.is_active !== false}
                onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
              />
              שיטה פעילה
            </label>
            <label className="flex items-center gap-2 text-xs font-bold">
              <input
                type="checkbox"
                checked={editing.show_in_showcase !== false}
                onChange={(e) => setEditing({ ...editing, show_in_showcase: e.target.checked })}
              />
              הצג בסקשן &quot;מהלוגו שלך למוצר ביד&quot;
            </label>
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
              <span>{saving ? "שומר..." : "שמור שיטה"}</span>
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-slate-500">טוען שיטות מיתוג...</p>
        ) : (
          methods.map((m) => (
            <div
              key={m.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#171321]">{m.label_he}</span>
                  {!m.is_active && (
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                      כבוי
                    </span>
                  )}
                  {m.show_in_showcase && (
                    <span className="rounded bg-purple-50 px-2 py-0.5 text-xs font-bold text-[#4A1D6E]">
                      בסקשן ראשי
                    </span>
                  )}
                </div>
                {m.short_desc_he && <p className="text-xs text-slate-500">{m.short_desc_he}</p>}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(m)}
                  aria-label={`עריכת ${m.label_he}`}
                  className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA]"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(m.id)}
                  aria-label={`מחיקת ${m.label_he}`}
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
