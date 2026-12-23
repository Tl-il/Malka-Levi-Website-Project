"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface NavItem {
  id: string;
  location: string;
  label_he: string;
  url: string;
  sort_order: number;
}

export default function AdminMenusPage() {
  const [items, setItems] = useState<NavItem[]>([]);
  const [form, setForm] = useState({ location: "header", label_he: "", url: "", sort_order: 1 });

  const load = () => {
    fetch("/api/admin/cms?entity=navigation_items", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: NavItem[] }) => setItems(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.label_he || !form.url) return;
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "navigation_items", data: form }),
    });
    setForm({ location: "header", label_he: "", url: "", sort_order: items.length + 1 });
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "navigation_items", id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">בנאי תפריטים</h1>
      <form onSubmit={handleAdd} className="grid gap-3 rounded-2xl border border-purple-100 bg-white p-5 sm:grid-cols-4">
        <select
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        >
          <option value="header">תפריט ראשי (Header)</option>
          <option value="mobile">תפריט מובייל</option>
          <option value="footer">כותרת תחתונה (Footer)</option>
        </select>
        <input
          type="text"
          placeholder="שם הקישור בעברית"
          value={form.label_he}
          onChange={(e) => setForm({ ...form, label_he: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <input
          type="text"
          placeholder="כתובת (/catalog)"
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <button type="submit" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white">
          <Plus className="h-4 w-4" /> הוסף קישור
        </button>
      </form>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-xl border border-purple-100 bg-white p-4">
            <div>
              <span className="me-2 rounded bg-purple-50 px-2 py-0.5 text-xs font-bold text-[#4A1D6E]">{item.location}</span>
              <span className="font-bold">{item.label_he}</span>
              <span className="ms-2 text-xs text-slate-500">{item.url}</span>
            </div>
            <button type="button" onClick={() => handleDelete(item.id)} className="text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
