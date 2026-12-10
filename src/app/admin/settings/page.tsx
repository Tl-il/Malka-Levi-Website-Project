"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { SITE_CONFIG } from "@/data/site-config";
import { Save } from "lucide-react";

export default function AdminSettingsPage() {
  const [phone, setPhone] = useState<string>(SITE_CONFIG.phoneDisplay);
  const [whatsappMessage, setWhatsappMessage] = useState<string>(SITE_CONFIG.whatsappDefaultMessage);
  const [coordinatorName, setCoordinatorName] = useState<string>(SITE_CONFIG.accessibilityCoordinatorName);
  const [bannerText, setBannerText] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("site_settings")
        .select("*")
        .eq("key", "general")
        .single();
      if (data?.value_json) {
        const v = data.value_json as Record<string, string>;
        if (v.phone) setPhone(v.phone);
        if (v.whatsappMessage) setWhatsappMessage(v.whatsappMessage);
        if (v.coordinatorName) setCoordinatorName(v.coordinatorName);
        if (v.bannerText) setBannerText(v.bannerText);
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(null);
    try {
      const supabase = createClient();
      await supabase.from("site_settings").upsert({
        key: "general",
        value_json: { phone, whatsappMessage, coordinatorName, bannerText },
      });
      await fetch("/api/admin/revalidate", { method: "POST" });
      setSavedMsg("ההגדרות נשמרו בהצלחה.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
        <h1 className="text-2xl font-bold text-[#171321]">הגדרות אתר כלליות</h1>
        <p className="mt-1 text-sm text-slate-600">
          עדכון פרטי התקשרות, הודעת וואטסאפ, רכז נגישות ובאנר עונתי.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border border-purple-100 bg-white p-6 shadow-xs"
      >
        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">טלפון לתצוגה</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">הודעת וואטסאפ ברירת מחדל</label>
          <textarea
            rows={2}
            value={whatsappMessage}
            onChange={(e) => setWhatsappMessage(e.target.value)}
            className="w-full rounded-lg border border-purple-200 p-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">שם רכז/ת נגישות (ת״י 5568)</label>
          <input
            type="text"
            value={coordinatorName}
            onChange={(e) => setCoordinatorName(e.target.value)}
            className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">באנר הודעה עונתי (אופציונלי)</label>
          <input
            type="text"
            value={bannerText}
            onChange={(e) => setBannerText(e.target.value)}
            placeholder="למשל: הזמנות לחגי תשרי — מומלץ להקדים הזמנה!"
            className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
          />
        </div>

        {savedMsg && <p className="text-sm font-bold text-emerald-700">{savedMsg}</p>}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#4A1D6E] px-6 text-sm font-bold text-white hover:bg-[#351252] disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{saving ? "שומר..." : "שמור הגדרות"}</span>
        </button>
      </form>
    </div>
  );
}
