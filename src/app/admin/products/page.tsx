"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, Upload, X, Star } from "lucide-react";
import { PRODUCTS, BRANDING_METHOD_LABELS } from "@/data/catalog";
import { LEGACY_CATEGORIES } from "@/data/site-config";
import type { BrandingMethod } from "@/types";

const ADMIN_BRANDING_OPTIONS = [
  "חריטת לייזר",
  "הדפסת משי",
  "הדפסת טמפון",
  "הדפסת UV",
  "הדפסת DTF",
  "סובלימציה",
  "רקמה",
  "הטבעה",
] as const;

interface CategoryRow {
  id: string;
  slug: string;
  name_he: string;
}

interface ProductRow {
  id: string;
  sku: string;
  slug: string;
  name_he: string;
  category_id: string;
  short_desc_he: string;
  min_order_qty: number;
  lead_time_he: string;
  branding_methods: string[];
  images_json: Array<{ url: string; altHe: string; isPrimary?: boolean }>;
  is_featured: boolean;
  is_active: boolean;
  is_hidden?: boolean;
  hidden_always?: boolean;
  visible_from?: string | null;
  visible_until?: string | null;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<ProductRow> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [brandingOptions, setBrandingOptions] = useState<string[]>([...ADMIN_BRANDING_OPTIONS]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes, brandRes] = await Promise.all([
        fetch("/api/admin/products", { cache: "no-store" }),
        fetch("/api/admin/categories", { cache: "no-store" }),
        fetch("/api/admin/branding", { cache: "no-store" }),
      ]);
      const prodData = (await prodRes.json()) as { products?: ProductRow[]; error?: string };
      const catData = (await catRes.json()) as { categories?: CategoryRow[]; error?: string };
      const brandData = (await brandRes.json()) as {
        methods?: Array<{ label_he: string; is_active: boolean }>;
      };
      if (brandData.methods && brandData.methods.length > 0) {
        const activeLabels = brandData.methods
          .filter((m) => m.is_active)
          .map((m) => m.label_he);
        if (activeLabels.length > 0) setBrandingOptions(activeLabels);
      }

      if (catData.categories && catData.categories.length > 0) {
        setCategories(catData.categories);
      } else {
        setCategories(
          LEGACY_CATEGORIES.map((c) => ({ id: c.slug, slug: c.slug, name_he: c.nameHe }))
        );
      }

      if (prodData.products && prodData.products.length > 0) {
        setProducts(prodData.products);
      } else {
        setProducts(
          PRODUCTS.filter((p) => p.isActive).map((p) => ({
            id: p.id,
            sku: p.sku,
            slug: p.slug,
            name_he: p.nameHe,
            category_id: p.categorySlug,
            short_desc_he: p.shortDescriptionHe,
            min_order_qty: p.minOrderQty,
            lead_time_he: p.leadTimeDaysHe,
            branding_methods: p.brandingMethods,
            images_json: p.images,
            is_featured: Boolean(p.isFeatured),
            is_active: p.isActive,
          }))
        );
      }
    } catch {
      setFeedback({ type: "error", text: "שגיאה בטעינת המוצרים מ-Neon." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const triggerRevalidate = async () => {
    await fetch("/api/admin/revalidate", { method: "POST" });
  };

  const toggleField = async (
    id: string,
    field: "is_active" | "is_featured",
    current: boolean,
    sku?: string
  ) => {
    setFeedback(null);
    const res = await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, sku, field, value: !current }),
    });
    if (!res.ok) {
      setFeedback({ type: "error", text: "שגיאה בעדכון המוצר ב-Neon." });
      return;
    }
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: !current } : p))
    );
    await triggerRevalidate();
    setFeedback({ type: "ok", text: "המוצר עודכן בהצלחה ב-Neon." });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("האם למחוק את המוצר מהקטלוג?")) return;
    setFeedback(null);
    const res = await fetch("/api/admin/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) {
      setFeedback({ type: "error", text: "שגיאה במחיקת המוצר מ-Neon." });
      return;
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
    await triggerRevalidate();
    setFeedback({ type: "ok", text: "המוצר נמחק בהצלחה מ-Neon." });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("שגיאה בקריאת הקובץ"));
        reader.readAsDataURL(file);
      });
      const currentImages = editing.images_json || [];
      setEditing({
        ...editing,
        images_json: [
          ...currentImages,
          { url: dataUrl, altHe: editing.name_he || "תמונת מוצר", isPrimary: currentImages.length === 0 },
        ],
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.sku || !editing.name_he || !editing.category_id) {
      alert("נא למלא מק״ט, שם מוצר וקטגוריה.");
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const slug =
        editing.slug?.trim() ||
        `${editing.sku.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      const payload = {
        id: editing.id,
        sku: editing.sku.trim(),
        slug,
        name_he: editing.name_he.trim(),
        category_id: editing.category_id,
        short_desc_he: editing.short_desc_he || "",
        min_order_qty: Number(editing.min_order_qty) || 1,
        lead_time_he: editing.lead_time_he || "7-10 ימי עסקים",
        branding_methods: editing.branding_methods || [],
        images_json: editing.images_json || [],
        is_featured: Boolean(editing.is_featured),
        is_active: editing.is_active !== false,
        is_hidden: Boolean(editing.is_hidden),
        hidden_always: Boolean(editing.hidden_always),
        visible_from: editing.visible_from ? new Date(editing.visible_from).toISOString() : null,
        visible_until: editing.visible_until ? new Date(editing.visible_until).toISOString() : null,
      };
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", text: data.error || "שגיאה בשמירת המוצר ב-Neon." });
        return;
      }
      setEditing(null);
      await loadData();
      await triggerRevalidate();
      setFeedback({ type: "ok", text: "המוצר נשמר בהצלחה ב-Neon." });
    } catch {
      setFeedback({ type: "error", text: "שגיאת רשת בשמירת המוצר." });
    } finally {
      setSaving(false);
    }
  };

  const filtered = products.filter((p) => {
    const matchesCat = selectedCategory === "all" || p.category_id === selectedCategory;
    const matchesFeatured = !featuredOnly || p.is_featured;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q || p.name_he.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    return matchesCat && matchesFeatured && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold text-[#171321]">ניהול מוצרים</h1>
          {feedback && (
            <p
              role="status"
              className={`mt-2 rounded-xl px-4 py-2 text-sm font-bold ${
                feedback.type === "ok"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {feedback.text}
            </p>
          )}
          <p className="text-sm text-slate-600">סה״כ {filtered.length} מוצרים מוצגים</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              sku: "",
              name_he: "",
              category_id: categories[0]?.id || "",
              short_desc_he: "",
              min_order_qty: 50,
              lead_time_he: "7-10 ימי עסקים",
              branding_methods: [],
              images_json: [],
              is_featured: false,
              is_active: true,
            })
          }
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#4A1D6E] px-4 py-2 text-sm font-bold text-white hover:bg-[#351252]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>הוסף מוצר חדש</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 rounded-2xl border border-purple-100 bg-white p-4 shadow-xs">
        <div className="relative min-w-[220px] flex-1">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="חיפוש לפי שם מוצר או מק״ט..."
            className="h-11 w-full rounded-lg border border-purple-200 ps-10 pe-3 text-sm focus:border-[#4A1D6E] focus:outline-none"
          />
          <Search className="absolute start-3 top-3 h-5 w-5 text-slate-400" aria-hidden="true" />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="סינון לפי קטגוריה"
          className="h-11 rounded-lg border border-purple-200 bg-white px-3 text-sm focus:border-[#4A1D6E] focus:outline-none"
        >
          <option value="all">כל הקטגוריות</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name_he}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setFeaturedOnly((v) => !v)}
          aria-pressed={featuredOnly}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 text-sm font-bold transition-colors ${
            featuredOnly
              ? "border-amber-400 bg-amber-50 text-amber-800"
              : "border-purple-200 bg-white text-slate-700 hover:bg-[#F7F4FA]"
          }`}
        >
          <Star className="h-4 w-4" aria-hidden="true" />
          <span>מומלצים בלבד</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-purple-100 bg-white shadow-xs">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-purple-100 bg-[#F7F4FA] text-xs font-bold text-[#4A1D6E]">
            <tr>
              <th className="px-4 py-3 text-start">מק״ט</th>
              <th className="px-4 py-3 text-start">שם מוצר</th>
              <th className="px-4 py-3 text-start">מינימום</th>
              <th className="px-4 py-3 text-start">מומלץ</th>
              <th className="px-4 py-3 text-start">סטטוס</th>
              <th className="px-4 py-3 text-start">פעולות</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-50">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  טוען מוצרים...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  לא נמצאו מוצרים תואמים.
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#F7F4FA]/40">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-[#4A1D6E]">
                    {p.sku}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#171321]">{p.name_he}</td>
                  <td className="px-4 py-3 text-slate-600">{p.min_order_qty} יח׳</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleField(p.id, "is_featured", p.is_featured, p.sku)}
                      aria-label="סימון כמוצר מומלץ"
                      className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg ${
                        p.is_featured ? "text-amber-500" : "text-slate-300 hover:text-slate-500"
                      }`}
                    >
                      <Star className="h-5 w-5 fill-current" aria-hidden="true" />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleField(p.id, "is_active", p.is_active, p.sku)}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        p.is_active
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {p.is_active ? "פעיל" : "מוסתר"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditing(p)}
                        aria-label={`עריכת ${p.name_he}`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA]"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        aria-label={`מחיקת ${p.name_he}`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-purple-100 pb-3">
              <h2 className="text-lg font-bold text-[#171321]">
                {editing.id ? "עריכת מוצר" : "הוספת מוצר חדש"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="סגירה"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">מק״ט (SKU)</label>
                  <input
                    type="text"
                    required
                    value={editing.sku || ""}
                    onChange={(e) => setEditing({ ...editing, sku: e.target.value })}
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">קטגוריה</label>
                  <select
                    required
                    value={editing.category_id || ""}
                    onChange={(e) => setEditing({ ...editing, category_id: e.target.value })}
                    className="h-11 w-full rounded-lg border border-purple-200 bg-white px-3 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name_he}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">שם המוצר בעברית</label>
                <input
                  type="text"
                  required
                  value={editing.name_he || ""}
                  onChange={(e) => setEditing({ ...editing, name_he: e.target.value })}
                  className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">תיאור קצר</label>
                <textarea
                  rows={2}
                  value={editing.short_desc_he || ""}
                  onChange={(e) => setEditing({ ...editing, short_desc_he: e.target.value })}
                  className="w-full rounded-lg border border-purple-200 p-3 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">מינימום הזמנה</label>
                  <input
                    type="number"
                    min={1}
                    value={editing.min_order_qty ?? 50}
                    onChange={(e) =>
                      setEditing({ ...editing, min_order_qty: Number(e.target.value) })
                    }
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">זמן אספקה</label>
                  <input
                    type="text"
                    value={editing.lead_time_he || ""}
                    onChange={(e) => setEditing({ ...editing, lead_time_he: e.target.value })}
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  העלאת תמונת מוצר (catalog-images)
                </label>
                <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-purple-300 bg-[#F7F4FA] px-4 py-2 text-sm font-medium text-[#4A1D6E] hover:bg-purple-50">
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>{uploading ? "מעלה תמונה..." : "בחר תמונה להעלאה"}</span>
                  <input
                    type="file"
                    accept="image/webp,image/jpeg,image/png"
                    onChange={handleImageUpload}
                    className="sr-only"
                    disabled={uploading}
                  />
                </label>
                {editing.images_json && editing.images_json.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-3">
                    {editing.images_json.map((img, idx) => (
                      <div
                        key={`${img.url}-${idx}`}
                        className="relative rounded-xl border border-purple-200 bg-[#FAFAFC] p-1.5"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.url}
                          alt={img.altHe || "תצוגה מקדימה"}
                          className="h-20 w-20 rounded-lg object-contain"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              images_json: (editing.images_json || []).filter(
                                (_, i) => i !== idx
                              ),
                            })
                          }
                          aria-label="הסרת תמונה"
                          className="absolute -end-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow-xs hover:bg-red-700"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#171321]">
                  שיטות מיתוג / הדפסה
                </label>
                <div className="flex flex-wrap gap-2">
                  {brandingOptions.map((method) => {
                    const currentMethods = (editing.branding_methods || []).map(
                      (m) => BRANDING_METHOD_LABELS[m as BrandingMethod] ?? m
                    );
                    const isChecked = currentMethods.includes(method);
                    return (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={isChecked}
                        onClick={() => {
                          const next = isChecked
                            ? currentMethods.filter((m) => m !== method)
                            : [...currentMethods, method];
                          setEditing({ ...editing, branding_methods: next });
                        }}
                        className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                          isChecked
                            ? "border-[#4A1D6E] bg-[#4A1D6E] text-white"
                            : "border-purple-200 bg-white text-slate-700 hover:bg-[#F7F4FA]"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-purple-100 bg-[#FAFAFC] p-3">
                <label className="flex items-center gap-2 text-xs font-bold text-[#171321]">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.is_hidden)}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        is_hidden: e.target.checked,
                        hidden_always: e.target.checked ? Boolean(editing.hidden_always) : false,
                      })
                    }
                  />
                  מוסתר (ברירת מחדל: גלוי באתר)
                </label>

                {editing.is_hidden && (
                  <div className="mt-3 space-y-3 border-t border-purple-100 pt-3">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={Boolean(editing.hidden_always)}
                        onChange={(e) =>
                          setEditing({ ...editing, hidden_always: e.target.checked })
                        }
                      />
                      מוסתר תמיד
                    </label>

                    {!editing.hidden_always && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-bold text-slate-700">
                            תאריך התחלה (גלוי החל מ-)
                          </label>
                          <input
                            type="datetime-local"
                            value={
                              editing.visible_from
                                ? new Date(editing.visible_from).toISOString().slice(0, 16)
                                : ""
                            }
                            onChange={(e) =>
                              setEditing({ ...editing, visible_from: e.target.value })
                            }
                            className="min-h-[40px] w-full rounded-lg border border-purple-200 bg-white px-2.5 text-xs"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold text-slate-700">
                            תאריך סיום (גלוי עד-)
                          </label>
                          <input
                            type="datetime-local"
                            value={
                              editing.visible_until
                                ? new Date(editing.visible_until).toISOString().slice(0, 16)
                                : ""
                            }
                            onChange={(e) =>
                              setEditing({ ...editing, visible_until: e.target.value })
                            }
                            className="min-h-[40px] w-full rounded-lg border border-purple-200 bg-white px-2.5 text-xs"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 border-t border-purple-100 pt-4">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="min-h-[44px] rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700"
                >
                  ביטול
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] rounded-lg bg-[#4A1D6E] px-6 text-sm font-bold text-white hover:bg-[#351252] disabled:opacity-60"
                >
                  {saving ? "שומר..." : "שמור מוצר"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
