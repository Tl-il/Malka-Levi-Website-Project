"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Copy, Check, Megaphone, Files } from "lucide-react";
import { LEGACY_CATEGORIES } from "@/data/site-config";
import type {
  PromoBannerRecord,
  PromoFrequency,
  PromoPlacement,
  PromoThemeVariant,
} from "@/lib/promotions-db";

const PLACEMENT_LABELS: Record<PromoPlacement, string> = {
  top_bar: "פס עליון דק",
  popup: "חלון קופץ (Popup)",
  inline_home: "באנר בעמוד הבית",
  floating_card: "כרטיס פינתי צף",
};

const THEME_STYLES: Record<PromoThemeVariant, string> = {
  purple: "bg-[#4A1D6E] text-white border-[#7A49A5]",
  gold: "bg-amber-50 text-[#171321] border-amber-400",
  dark: "bg-[#171321] text-white border-slate-700",
  light: "bg-white text-[#171321] border-purple-200",
};

function getBannerStatus(b: PromoBannerRecord): {
  label: string;
  className: string;
} {
  if (!b.is_active) {
    return { label: "כבוי", className: "bg-slate-100 text-slate-600" };
  }
  const now = Date.now();
  if (b.start_at && new Date(b.start_at).getTime() > now) {
    return { label: "מתוזמן", className: "bg-amber-50 text-amber-800" };
  }
  if (b.end_at && new Date(b.end_at).getTime() < now) {
    return { label: "הסתיים", className: "bg-red-50 text-red-700" };
  }
  return { label: "פעיל כעת", className: "bg-emerald-50 text-emerald-700" };
}

function toDatetimeLocal(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

const EMPTY_FORM: Partial<PromoBannerRecord> = {
  title: "",
  body: "",
  coupon_code: "",
  cta_label: "",
  cta_url: "",
  placement: "top_bar",
  target_pages: "all",
  start_at: "",
  end_at: "",
  frequency: "always",
  frequency_value: 1,
  delay_seconds: 2,
  theme_variant: "purple",
  priority: 10,
  is_active: true,
};

export default function AdminPromotionsPage() {
  const [banners, setBanners] = useState<PromoBannerRecord[]>([]);
  const [editing, setEditing] = useState<Partial<PromoBannerRecord> | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copiedPreview, setCopiedPreview] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(
    null
  );

  const loadBanners = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/promotions", { cache: "no-store" });
      const data = (await res.json()) as {
        promotions?: PromoBannerRecord[];
        error?: string;
      };
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בטעינת הבאנרים." });
        return;
      }
      setBanners(data.promotions || []);
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בטעינת הבאנרים." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBanners();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title?.trim()) {
      setFeedback({ type: "error", text: "נא להזין כותרת לבאנר." });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const payload = {
        ...editing,
        start_at: editing.start_at ? new Date(editing.start_at).toISOString() : null,
        end_at: editing.end_at ? new Date(editing.end_at).toISOString() : null,
      };
      const res = await fetch("/api/admin/promotions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בשמירת הבאנר." });
        return;
      }
      setEditing(null);
      await loadBanners();
      setFeedback({ type: "ok", text: "הבאנר נשמר בהצלחה ב-Neon." });
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בשמירת הבאנר." });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (b: PromoBannerRecord) => {
    const res = await fetch("/api/admin/promotions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: b.id, is_active: !b.is_active }),
    });
    if (res.ok) {
      setBanners((prev) =>
        prev.map((item) =>
          item.id === b.id ? { ...item, is_active: !b.is_active } : item
        )
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("האם למחוק באנר זה לצמיתות?")) return;
    const res = await fetch("/api/admin/promotions", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setBanners((prev) => prev.filter((b) => b.id !== id));
      setFeedback({ type: "ok", text: "הבאנר נמחק בהצלחה." });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#171321]">
            ניהול הטבות, באנרים וקופונים
          </h1>
          <p className="text-sm text-slate-600">
            תזמון מבצעים, קודי קופון ובאנרים דינמיים באתר החי (נשמר ב-Neon)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_FORM })}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>באנר / קופון חדש</span>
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
        <div className="grid gap-6 rounded-2xl border border-purple-200 bg-white p-6 shadow-md lg:grid-cols-12">
          <form onSubmit={handleSave} className="space-y-4 lg:col-span-7">
            <h2 className="text-lg font-extrabold text-[#171321]">
              {editing.id ? "עריכת באנר" : "יצירת באנר / קופון חדש"}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold">כותרת קצרה *</label>
                <input
                  type="text"
                  required
                  value={editing.title || ""}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">קוד קופון (אופציונלי)</label>
                <input
                  type="text"
                  value={editing.coupon_code || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, coupon_code: e.target.value.toUpperCase() })
                  }
                  placeholder="לדוגמה: MALKA10"
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">טקסט ההטבה</label>
              <textarea
                rows={2}
                value={editing.body || ""}
                onChange={(e) => setEditing({ ...editing, body: e.target.value })}
                className="w-full rounded-xl border border-purple-200 p-3 text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold">טקסט כפתור פעולה (CTA)</label>
                <input
                  type="text"
                  value={editing.cta_label || ""}
                  onChange={(e) => setEditing({ ...editing, cta_label: e.target.value })}
                  placeholder="לדוגמה: לקטלוג המוצרים"
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">קישור כפתור פעולה</label>
                <input
                  type="text"
                  value={editing.cta_url || ""}
                  onChange={(e) => setEditing({ ...editing, cta_url: e.target.value })}
                  placeholder="/catalog"
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold">מיקום באתר</label>
                <select
                  value={editing.placement || "top_bar"}
                  onChange={(e) =>
                    setEditing({ ...editing, placement: e.target.value as PromoPlacement })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                >
                  <option value="top_bar">פס עליון דק</option>
                  <option value="popup">חלון קופץ (Popup)</option>
                  <option value="inline_home">באנר בעמוד הבית</option>
                  <option value="floating_card">כרטיס פינתי צף</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">עמודי יעד</label>
                <select
                  value={editing.target_pages || "all"}
                  onChange={(e) =>
                    setEditing({ ...editing, target_pages: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                >
                  <option value="all">כל האתר</option>
                  <option value="home">עמוד הבית בלבד</option>
                  <option value="catalog">קטלוג</option>
                  <option value="product">עמודי מוצר</option>
                  <option value="quote">עמוד סל הצעה (/quote)</option>
                  {LEGACY_CATEGORIES.map((c) => (
                    <option key={c.slug} value={`category:${c.slug}`}>
                      קטגוריה: {c.nameHe}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">ערכת צבעים</label>
                <select
                  value={editing.theme_variant || "purple"}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      theme_variant: e.target.value as PromoThemeVariant,
                    })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                >
                  <option value="purple">סגול מותג</option>
                  <option value="gold">זהב חגיגי</option>
                  <option value="dark">כהה</option>
                  <option value="light">בהיר</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold">
                  תאריך ושעת התחלה (שעון ישראל)
                </label>
                <input
                  type="datetime-local"
                  value={toDatetimeLocal(editing.start_at)}
                  onChange={(e) => setEditing({ ...editing, start_at: e.target.value })}
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">
                  תאריך ושעת סיום (שעון ישראל)
                </label>
                <input
                  type="datetime-local"
                  value={toDatetimeLocal(editing.end_at)}
                  onChange={(e) => setEditing({ ...editing, end_at: e.target.value })}
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold">תדירות הצגה לגולש</label>
                <select
                  value={editing.frequency || "always"}
                  onChange={(e) =>
                    setEditing({ ...editing, frequency: e.target.value as PromoFrequency })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                >
                  <option value="always">תמיד</option>
                  <option value="once_per_session">פעם בסשן</option>
                  <option value="once_ever">פעם אחת בלבד</option>
                  <option value="every_x_days">פעם ב-X ימים</option>
                  <option value="max_n_times">עד N פעמים לגולש</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">ערך X / N</label>
                <input
                  type="number"
                  min={1}
                  value={editing.frequency_value ?? 1}
                  onChange={(e) =>
                    setEditing({ ...editing, frequency_value: Number(e.target.value) })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">השהיה (שניות)</label>
                <input
                  type="number"
                  min={0}
                  value={editing.delay_seconds ?? 2}
                  onChange={(e) =>
                    setEditing({ ...editing, delay_seconds: Number(e.target.value) })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-xs font-bold">
                <input
                  type="checkbox"
                  checked={editing.is_active !== false}
                  onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
                />
                באנר פעיל
              </label>
              <div className="flex items-center gap-2">
                <label className="text-xs font-bold">עדיפות:</label>
                <input
                  type="number"
                  value={editing.priority ?? 10}
                  onChange={(e) =>
                    setEditing({ ...editing, priority: Number(e.target.value) })
                  }
                  className="min-h-[36px] w-20 rounded-lg border border-purple-200 px-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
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
                className="min-h-[44px] rounded-xl bg-[#4A1D6E] px-6 text-sm font-bold text-white hover:bg-[#351252] disabled:opacity-60"
              >
                {saving ? "שומר..." : "שמור באנר"}
              </button>
            </div>
          </form>

          {/* Live Preview */}
          <div className="space-y-3 lg:col-span-5">
            <p className="text-xs font-bold text-slate-500">תצוגה מקדימה חיה (Preview)</p>
            <div
              className={`rounded-2xl border p-5 shadow-sm ${
                THEME_STYLES[(editing.theme_variant as PromoThemeVariant) || "purple"]
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-base font-extrabold">
                    {editing.title || "כותרת הבאנר תופיע כאן"}
                  </p>
                  {editing.body && (
                    <p className="mt-1 text-sm opacity-90">{editing.body}</p>
                  )}
                </div>
                <Megaphone className="h-5 w-5 shrink-0 opacity-80" aria-hidden="true" />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {editing.coupon_code && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(editing.coupon_code || "");
                      setCopiedPreview(true);
                      setTimeout(() => setCopiedPreview(false), 1500);
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-current/25 bg-black/10 px-3 text-xs font-bold"
                  >
                    {copiedPreview ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>הועתק!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>העתק קוד: {editing.coupon_code}</span>
                      </>
                    )}
                  </button>
                )}
                {editing.cta_label && (
                  <span className="inline-flex min-h-[36px] items-center rounded-lg bg-white px-3 text-xs font-bold text-[#171321] shadow-xs">
                    {editing.cta_label}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-slate-500">טוען באנרים...</p>
        ) : banners.length === 0 ? (
          <div className="rounded-2xl border border-purple-100 bg-white p-8 text-center text-sm text-slate-500">
            עדיין לא נוצרו באנרים או קודי קופון. לחצו על &quot;באנר / קופון חדש&quot; כדי להתחיל.
          </div>
        ) : (
          banners.map((b) => {
            const status = getBannerStatus(b);
            return (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-xs"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${status.className}`}
                    >
                      {status.label}
                    </span>
                    <span className="text-base font-extrabold text-[#171321]">{b.title}</span>
                    {b.coupon_code && (
                      <span className="rounded-md bg-purple-50 px-2 py-0.5 text-xs font-bold text-[#4A1D6E]">
                        קופון: {b.coupon_code}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    מיקום: {PLACEMENT_LABELS[b.placement]} | יעד: {b.target_pages} | עדיפות:{" "}
                    {b.priority}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(b)}
                    className={`min-h-[38px] rounded-xl px-3 text-xs font-bold ${
                      b.is_active
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {b.is_active ? "פעיל" : "כבוי"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...b,
                        id: undefined,
                        title: `${b.title} (עותק)`,
                      })
                    }
                    aria-label={`שכפול ${b.title}`}
                    title="שכפל באנר"
                    className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA]"
                  >
                    <Files className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(b)}
                    aria-label={`עריכת ${b.title}`}
                    className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA]"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(b.id)}
                    aria-label={`מחיקת ${b.title}`}
                    className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
