"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface PresetRow {
  id: string;
  name_he: string;
  hero_title: string;
  accent_color: string;
}

export default function AdminThemesPage() {
  const [items, setItems] = useState<PresetRow[]>([]);
  const [form, setForm] = useState({ name_he: "", hero_title: "", accent_color: "#4A1D6E" });

  const load = () => {
    fetch("/api/admin/cms?entity=presets", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: PresetRow[] }) => setItems(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name_he) return;
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "presets", data: form }),
    });
    setForm({ name_he: "", hero_title: "", accent_color: "#4A1D6E" });
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "presets", id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">מצבים עונתיים (Presets)</h1>
      <form onSubmit={handleAdd} className="grid gap-3 rounded-2xl border border-purple-100 bg-white p-5 sm:grid-cols-3">
        <input
          type="text"
          placeholder="שם מצב (חגים / כנסים)"
          value={form.name_he}
          onChange={(e) => setForm({ ...form, name_he: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <input
          type="text"
          placeholder="כותרת Hero למצב זה"
          value={form.hero_title}
          onChange={(e) => setForm({ ...form, hero_title: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <button type="submit" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white">
          <Plus className="h-4 w-4" /> שמור פריסט
        </button>
      </form>
      <div className="space-y-2">
        {items.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl border border-purple-100 bg-white p-4">
            <p className="font-bold text-[#171321]">{p.name_he}</p>
            <button type="button" onClick={() => handleDelete(p.id)} className="text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
