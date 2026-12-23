"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface ProposalRow {
  id: string;
  token: string;
  client_name: string;
  view_count: number;
}

export default function AdminProposalsPage() {
  const [items, setItems] = useState<ProposalRow[]>([]);
  const [form, setForm] = useState({ client_name: "", intro_note_he: "" });

  const load = () => {
    fetch("/api/admin/cms?entity=proposals", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: ProposalRow[] }) => setItems(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.client_name) return;
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "proposals", data: form }),
    });
    setForm({ client_name: "", intro_note_he: "" });
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "proposals", id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">חדרי תצוגה פרטיים ללקוח</h1>
      <form onSubmit={handleAdd} className="grid gap-3 rounded-2xl border border-purple-100 bg-white p-5 sm:grid-cols-3">
        <input
          type="text"
          placeholder="שם הלקוח / החברה"
          value={form.client_name}
          onChange={(e) => setForm({ ...form, client_name: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <input
          type="text"
          placeholder="הערת פתיחה ללקוח"
          value={form.intro_note_he}
          onChange={(e) => setForm({ ...form, intro_note_he: e.target.value })}
          className="min-h-[44px] rounded-xl border border-purple-200 px-3 text-sm"
        />
        <button type="submit" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white">
          <Plus className="h-4 w-4" /> צור חדר פרטי
        </button>
      </form>
      <div className="space-y-2">
        {items.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl border border-purple-100 bg-white p-4">
            <div>
              <p className="font-bold text-[#171321]">{p.client_name}</p>
              <p className="text-xs text-slate-500">/proposal/{p.token} | צפיות: {p.view_count}</p>
            </div>
            <button type="button" onClick={() => handleDelete(p.id)} className="text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
