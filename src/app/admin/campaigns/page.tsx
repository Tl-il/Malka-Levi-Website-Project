"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface CampaignRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
}

export default function AdminCampaignsPage() {
  const [items, setItems] = useState<CampaignRow[]>([]);
  const [form, setForm] = useState({ slug: "", title: "", subtitle: "" });

  const load = () => {
    fetch("/api/admin/cms?entity=campaigns", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: CampaignRow[] }) => setItems(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.slug || !form.title) return;
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "campaigns", data: form }),
    });
    setForm({ slug: "", title: "", subtitle: "" });
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "campaigns", id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">מחולל דפי קמפיין ואירועים</h1>
      <form onSubmit={handleAdd} className="grid gap-3 rounded-2xl border border-purple-100 bg-white p-5 sm:grid-cols-3">
        <input
          type="text"
          placeholder="Slug (rosh-hashana)"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <input
          type="text"
          placeholder="כותרת קמפיין"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <button type="submit" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white">
          <Plus className="h-4 w-4" /> צור קמפיין
        </button>
      </form>
      <div className="space-y-2">
        {items.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-xl border border-purple-100 bg-white p-4">
            <div>
              <p className="font-bold text-[#171321]">{c.title}</p>
              <p className="text-xs text-slate-500">/campaign/{c.slug}</p>
            </div>
            <button type="button" onClick={() => handleDelete(c.id)} className="text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
