"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface RedirectRow {
  id: string;
  source_path: string;
  target_path: string;
  status_code: number;
}

export default function AdminSeoPage() {
  const [redirects, setRedirects] = useState<RedirectRow[]>([]);
  const [form, setForm] = useState({ source_path: "", target_path: "", status_code: 301 });

  const load = () => {
    fetch("/api/admin/cms?entity=redirects", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: RedirectRow[] }) => setRedirects(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.source_path || !form.target_path) return;
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "redirects", data: form }),
    });
    setForm({ source_path: "", target_path: "", status_code: 301 });
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "redirects", id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">ניהול SEO והפניות 301</h1>
      <form onSubmit={handleAdd} className="grid gap-3 rounded-2xl border border-purple-100 bg-white p-5 sm:grid-cols-3">
        <input
          type="text"
          placeholder="נתיב מקור (/old-url)"
          value={form.source_path}
          onChange={(e) => setForm({ ...form, source_path: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <input
          type="text"
          placeholder="נתיב יעד (/catalog)"
          value={form.target_path}
          onChange={(e) => setForm({ ...form, target_path: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <button type="submit" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white">
          <Plus className="h-4 w-4" /> הוסף הפניה
        </button>
      </form>
      <div className="space-y-2">
        {redirects.map((r) => (
          <div key={r.id} className="flex items-center justify-between rounded-xl border border-purple-100 bg-white p-4">
            <p className="text-sm font-bold">
              {r.source_path} -&gt; {r.target_path} ({r.status_code})
            </p>
            <button type="button" onClick={() => handleDelete(r.id)} className="text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
