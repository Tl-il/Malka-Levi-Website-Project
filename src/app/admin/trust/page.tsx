"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, ArrowUp, ArrowDown, Save } from "lucide-react";

interface FaqRow {
  id: string;
  question: string;
  answer: string;
  page_scope: string;
  sort_order: number;
}

const EMPTY_FORM = {
  id: "",
  question: "",
  answer: "",
  page_scope: "all",
  sort_order: 0,
};

export default function AdminTrustPage() {
  const [faqs, setFaqs] = useState<FaqRow[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);

  const load = () => {
    fetch("/api/admin/cms?entity=faqs", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: FaqRow[] }) => setFaqs(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.question.trim() || !form.answer.trim()) return;
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "faqs",
        data: {
          ...form,
          sort_order: form.id ? form.sort_order : faqs.length + 1,
        },
      }),
    });
    setForm(EMPTY_FORM);
    load();
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= faqs.length) return;
    const current = faqs[index];
    const swap = faqs[targetIndex];
    const currentOrder = targetIndex + 1;
    const swapOrder = index + 1;

    await Promise.all([
      fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "faqs",
          data: { ...current, sort_order: currentOrder },
        }),
      }),
      fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "faqs",
          data: { ...swap, sort_order: swapOrder },
        }),
      }),
    ]);
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "faqs", id }),
    });
    if (form.id === id) setForm(EMPTY_FORM);
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">שאלות נפוצות ואמון (FAQ)</h1>
      <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-purple-100 bg-white p-5">
        <p className="text-sm font-bold text-[#4A1D6E]">
          {form.id ? "עריכת שאלה קיימת" : "הוספת שאלה חדשה"}
        </p>
        <input
          type="text"
          placeholder="שאלה"
          value={form.question}
          onChange={(e) => setForm({ ...form, question: e.target.value })}
          className="min-h-[44px] w-full rounded-xl border border-purple-200 px-3 text-sm"
        />
        <textarea
          rows={3}
          placeholder="תשובה"
          value={form.answer}
          onChange={(e) => setForm({ ...form, answer: e.target.value })}
          className="w-full rounded-xl border border-purple-200 p-3 text-sm"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252]"
          >
            {form.id ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{form.id ? "שמור שינויים" : "הוסף שאלה"}</span>
          </button>
          {form.id && (
            <button
              type="button"
              onClick={() => setForm(EMPTY_FORM)}
              className="min-h-[44px] rounded-xl border border-purple-200 px-4 text-sm font-semibold text-slate-700"
            >
              ביטול עריכה
            </button>
          )}
        </div>
      </form>
      <div className="space-y-2">
        {faqs.map((f, idx) => (
          <div
            key={f.id}
            className="flex items-start justify-between gap-4 rounded-xl border border-purple-100 bg-white p-4"
          >
            <div className="flex-1">
              <p className="font-bold text-[#171321]">{f.question}</p>
              <p className="mt-1 text-xs text-slate-600">{f.answer}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleMove(idx, -1)}
                disabled={idx === 0}
                aria-label="הזז למעלה"
                className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-purple-200 text-slate-700 hover:bg-[#F7F4FA] disabled:opacity-35"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleMove(idx, 1)}
                disabled={idx === faqs.length - 1}
                aria-label="הזז למטה"
                className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-purple-200 text-slate-700 hover:bg-[#F7F4FA] disabled:opacity-35"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setForm(f)}
                aria-label={`עריכת ${f.question}`}
                className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA]"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(f.id)}
                aria-label={`מחיקת ${f.question}`}
                className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
