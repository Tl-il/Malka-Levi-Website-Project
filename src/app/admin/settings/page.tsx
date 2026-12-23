"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export default function AdminSettingsPage() {
  const [form, setForm] = useState<{
    site_name: string;
    phone: string;
    whatsapp_number: string;
    email: string;
    address: string;
    facebook_url: string;
    default_whatsapp_msg: string;
    hours: string;
    hero_title: string;
    hero_subtitle: string;
    hero_cta_label: string;
  }>({
    site_name: SITE_CONFIG.businessNameHe,
    phone: SITE_CONFIG.phoneDisplay,
    whatsapp_number: SITE_CONFIG.whatsappNumber,
    email: SITE_CONFIG.email,
    address: SITE_CONFIG.addressHe,
    facebook_url: SITE_CONFIG.facebookUrl,
    default_whatsapp_msg: "שלום מלכה לוי, הגעתי דרך האתר ואשמח לקבל הצעת מחיר למוצרי פרסום.",
    hours: "א׳-ה׳ 09:00-18:00",
    hero_title: "מוצרי פרסום ומיתוג לעסקים",
    hero_subtitle: "מבחר רחב של מוצרי קידום מכירות ומתנות ממותגות עם לוגו החברה",
    hero_cta_label: "לקטלוג המוצרים",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/settings", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { settings?: typeof form; error?: string }) => {
        if (data.settings) {
          setForm({
            site_name: data.settings.site_name || SITE_CONFIG.businessNameHe,
            phone: data.settings.phone || SITE_CONFIG.phoneDisplay,
            whatsapp_number: data.settings.whatsapp_number || SITE_CONFIG.whatsappNumber,
            email: data.settings.email || SITE_CONFIG.email,
            address: data.settings.address || SITE_CONFIG.addressHe,
            facebook_url: data.settings.facebook_url || SITE_CONFIG.facebookUrl,
            default_whatsapp_msg:
              data.settings.default_whatsapp_msg ||
              "שלום מלכה לוי, הגעתי דרך האתר ואשמח לקבל הצעת מחיר למוצרי פרסום.",
            hours: data.settings.hours || "א׳-ה׳ 09:00-18:00",
            hero_title: data.settings.hero_title || "מוצרי פרסום ומיתוג לעסקים",
            hero_subtitle:
              data.settings.hero_subtitle ||
              "מבחר רחב של מוצרי קידום מכירות ומתנות ממותגות עם לוגו החברה",
            hero_cta_label: data.settings.hero_cta_label || "לקטלוג המוצרים",
          });
        }
      })
      .catch(() => {
        setMessage({ type: "error", text: "שגיאה בטעינת ההגדרות מ-Neon." });
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setMessage({ type: "error", text: data.error || "שגיאה בשמירת ההגדרות." });
        return;
      }
      await fetch("/api/admin/revalidate", { method: "POST" });
      setMessage({ type: "ok", text: "ההגדרות נשמרו בהצלחה ב-Neon." });
    } catch {
      setMessage({ type: "error", text: "שגיאת רשת בשמירת ההגדרות." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#171321]">הגדרות אתר</h1>
        <p className="text-sm text-slate-600">
          פרטי יצירת קשר והודעת וואטסאפ ברירת מחדל (נשמר ב-Neon)
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border border-purple-100 bg-white p-6 shadow-xs"
      >
        <div>
          <label className="mb-1 block text-xs font-bold text-[#171321]">שם העסק</label>
          <input
            type="text"
            value={form.site_name}
            onChange={(e) => setForm({ ...form, site_name: e.target.value })}
            className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#171321]">טלפון לתצוגה</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-[#171321]">מספר וואטסאפ</label>
            <input
              type="text"
              value={form.whatsapp_number}
              onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#171321]">דוא״ל</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#171321]">כתובת</label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#171321]">
            הודעת וואטסאפ ברירת מחדל
          </label>
          <textarea
            rows={3}
            value={form.default_whatsapp_msg}
            onChange={(e) => setForm({ ...form, default_whatsapp_msg: e.target.value })}
            className="w-full rounded-xl border border-purple-200 p-3 text-sm"
          />
        </div>

        {message && (
          <p
            role="status"
            className={`rounded-xl px-4 py-2.5 text-sm font-bold ${
              message.type === "ok"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {message.text}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-6 text-sm font-bold text-white hover:bg-[#351252] disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{saving ? "שומר..." : "שמור הגדרות"}</span>
        </button>
      </form>
    </div>
  );
}
