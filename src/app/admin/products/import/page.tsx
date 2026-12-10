"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Upload, CheckCircle2, AlertTriangle } from "lucide-react";

interface ParsedRow {
  sku: string;
  name_he: string;
  category_slug: string;
  min_order_qty: number;
  short_desc_he: string;
  valid: boolean;
  error?: string;
}

export default function AdminProductImportPage() {
  const [supplier, setSupplier] = useState("zeus");
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [importing, setImporting] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setResultMsg(null);

    const text = await file.text();
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length < 2) {
      setRows([]);
      setResultMsg("הקובץ ריק או אינו מכיל שורות נתונים.");
      return;
    }

    const seenSkus = new Set<string>();
    const parsed: ParsedRow[] = lines.slice(1).map((line) => {
      const cols = line.split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
      const [sku = "", name_he = "", category_slug = "misc-gifts", moqStr = "50", short_desc_he = ""] = cols;
      const min_order_qty = Number(moqStr) || 50;

      if (!sku || !name_he) {
        return { sku, name_he, category_slug, min_order_qty, short_desc_he, valid: false, error: "חסר מק״ט או שם מוצר" };
      }
      if (seenSkus.has(sku.toUpperCase())) {
        return { sku, name_he, category_slug, min_order_qty, short_desc_he, valid: false, error: "מק״ט כפול בקובץ" };
      }
      seenSkus.add(sku.toUpperCase());
      return { sku, name_he, category_slug, min_order_qty, short_desc_he, valid: true };
    });

    setRows(parsed);
  };

  const handleImport = async () => {
    const validRows = rows.filter((r) => r.valid);
    if (validRows.length === 0) return;
    setImporting(true);
    setResultMsg(null);

    try {
      const supabase = createClient();
      const { data: cats } = await supabase.from("categories").select("id, slug");
      const catMap = new Map((cats || []).map((c) => [c.slug, c.id]));
      const fallbackCatId = cats?.[0]?.id;

      if (!fallbackCatId) {
        setResultMsg("לא נמצאו קטגוריות בבסיס הנתונים. הרץ תחילה את סקריפט ה-Seed.");
        setImporting(false);
        return;
      }

      const payload = validRows.map((r) => ({
        sku: r.sku,
        slug: `${r.sku.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        name_he: r.name_he,
        category_id: catMap.get(r.category_slug) || fallbackCatId,
        min_order_qty: r.min_order_qty,
        short_desc_he: r.short_desc_he,
        is_active: true,
      }));

      const { error } = await supabase
        .from("products")
        .upsert(payload, { onConflict: "sku" });

      if (error) {
        setResultMsg("שגיאה בייבוא: " + error.message);
      } else {
        await fetch("/api/admin/revalidate", { method: "POST" });
        setResultMsg(`יובאו/עודכנו בהצלחה ${payload.length} מוצרים מקטלוג ${supplier.toUpperCase()}.`);
      }
    } finally {
      setImporting(false);
    }
  };

  const validCount = rows.filter((r) => r.valid).length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
        <h1 className="text-2xl font-bold text-[#171321]">ייבוא קטלוג ספקים (CSV)</h1>
        <p className="mt-1 text-sm text-slate-600">
          ייבוא מרוכז עם סינון כפילויות מק״ט (SKU) ותצוגה מקדימה לפני שמירה.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="supplier-select" className="mb-1.5 block text-sm font-bold text-slate-700">
              בחר ספק
            </label>
            <select
              id="supplier-select"
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              className="h-11 w-full rounded-lg border border-purple-200 bg-white px-3 text-sm"
            >
              <option value="zeus">זאוס (Zeus)</option>
              <option value="comfort">קומפורט (Comfort)</option>
              <option value="kraus">קראוס (Kraus)</option>
              <option value="wave2">וייב 2 (Wave2)</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-700">
              קובץ CSV (עמודות: sku,name_he,category_slug,min_order_qty,short_desc_he)
            </label>
            <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-purple-300 bg-[#F7F4FA] px-4 text-sm font-semibold text-[#4A1D6E] hover:bg-purple-50">
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>בחר קובץ CSV</span>
              <input type="file" accept=".csv,text/csv" onChange={handleFileChange} className="sr-only" />
            </label>
          </div>
        </div>

        {resultMsg && (
          <div className="mt-4 rounded-lg border border-purple-200 bg-[#F7F4FA] p-3 text-sm font-medium text-[#4A1D6E]">
            {resultMsg}
          </div>
        )}
      </div>

      {rows.length > 0 && (
        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-bold text-[#171321]">
              תצוגה מקדימה: {validCount} שורות תקינות מתוך {rows.length}
            </p>
            <button
              type="button"
              onClick={handleImport}
              disabled={importing || validCount === 0}
              className="min-h-[44px] rounded-lg bg-[#4A1D6E] px-5 text-sm font-bold text-white hover:bg-[#351252] disabled:opacity-60"
            >
              {importing ? "מייבא..." : `ייבא ${validCount} מוצרים`}
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-[#F7F4FA] text-[#4A1D6E]">
                <tr>
                  <th className="px-3 py-2 text-start">סטטוס</th>
                  <th className="px-3 py-2 text-start">מק״ט</th>
                  <th className="px-3 py-2 text-start">שם מוצר</th>
                  <th className="px-3 py-2 text-start">קטגוריה</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-50">
                {rows.map((r, idx) => (
                  <tr key={idx}>
                    <td className="px-3 py-2">
                      {r.valid ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-label="תקין" />
                      ) : (
                        <span className="inline-flex items-center gap-1 text-red-600">
                          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                          {r.error}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 font-mono">{r.sku}</td>
                    <td className="px-3 py-2">{r.name_he}</td>
                    <td className="px-3 py-2">{r.category_slug}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
