"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface FaqRow {
  id: string;
  question: string;
  answer: string;
  page_scope: string;
}

export default function AdminTrustPage() {
  const [faqs, setFaqs] = useState<FaqRow[]>([]);
  const [form, setForm] = useState({ question: "", answer: "", page_scope: "all" });

  const load = () => {
    fetch("/api/admin/cms?entity=faqs", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: FaqRow[] }) => setFaqs(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.question || !form.answer) return;
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "faqs", data: form }),
    });
    setForm({ question: "", answer: "", page_scope: "all" });
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "faqs", id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">שאלות נפוצות ואמון (FAQ)</h1>
      <form onSubmit={handleAdd} className="space-y-3 rounded-2xl border border-purple-100 bg-white p-5">
        <input
          type="text"
          placeholder="שאלה"
          value={form.question}
          onChange={(e) => setForm({ ...form, question: e.target.value })}
          className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
        />
        <textarea
          rows={2}
          placeholder="תשובה"
          value={form.answer}
          onChange={(e) => setForm({ ...form, answer: e.target.value })}
          className="w-full rounded-xl border border-purple-200 p-3 text-sm"
        />
        <button type="submit" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white">
          <Plus className="h-4 w-4" /> הוסף שאלה
        </button>
      </form>
      <div className="space-y-2">
        {faqs.map((f) => (
          <div key={f.id} className="flex items-start justify-between rounded-xl border border-purple-100 bg-white p-4">
            <div>
              <p className="font-bold text-[#171321]">{f.question}</p>
              <p className="text-xs text-slate-600">{f.answer}</p>
            </div>
            <button type="button" onClick={() => handleDelete(f.id)} className="text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
