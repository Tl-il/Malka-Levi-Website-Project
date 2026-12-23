"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface KitRow {
  id: string;
  slug: string;
  name_he: string;
  badge_he: string;
}

export default function AdminKitsPage() {
  const [items, setItems] = useState<KitRow[]>([]);
  const [form, setForm] = useState({ slug: "", name_he: "", badge_he: "" });

  const load = () => {
    fetch("/api/admin/cms?entity=kits", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: KitRow[] }) => setItems(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.slug || !form.name_he) return;
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "kits", data: form }),
    });
    setForm({ slug: "", name_he: "", badge_he: "" });
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "kits", id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">בנאי מארזים (Kit Builder)</h1>
      <form onSubmit={handleAdd} className="grid gap-3 rounded-2xl border border-purple-100 bg-white p-5 sm:grid-cols-3">
        <input
          type="text"
          placeholder="Slug (welcome-kit)"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <input
          type="text"
          placeholder="שם המארז"
          value={form.name_he}
          onChange={(e) => setForm({ ...form, name_he: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <button type="submit" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white">
          <Plus className="h-4 w-4" /> צור מארז
        </button>
      </form>
      <div className="space-y-2">
        {items.map((k) => (
          <div key={k.id} className="flex items-center justify-between rounded-xl border border-purple-100 bg-white p-4">
            <p className="font-bold text-[#171321]">{k.name_he}</p>
            <button type="button" onClick={() => handleDelete(k.id)} className="text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
