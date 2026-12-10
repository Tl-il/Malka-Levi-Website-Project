"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Save, Plus, X } from "lucide-react";
import { LEGACY_CATEGORIES } from "@/data/site-config";

interface CategoryEdit {
  id: string;
  slug: string;
  name_he: string;
  h1_he: string;
  seo_title: string;
  seo_description: string;
  intro_he: string;
  display_order: number;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CategoryEdit[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [newCat, setNewCat] = useState({
    name_he: "",
    slug: "",
    h1_he: "",
    seo_title: "",
    seo_description: "",
    intro_he: "",
    display_order: 9,
  });

  useEffect(() => {
    async function load() {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        setCategories(
          LEGACY_CATEGORIES.map((c, idx) => ({
            id: c.slug,
            slug: c.slug,
            name_he: c.nameHe,
            h1_he: c.h1He,
            seo_title: `${c.h1He} | מלכה לוי`,
            seo_description: `${c.h1He} באיכות גבוהה עם מיתוג לוגו לעסקים וארגונים.`,
            intro_he: "",
            display_order: idx + 1,
          }))
        );
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("categories")
        .select("*")
        .order("display_order");
      if (data) setCategories(data as CategoryEdit[]);
      setLoading(false);
    }
    load();
  }, []);

  const updateField = (id: string, field: keyof CategoryEdit, value: string | number) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const handleSave = async (cat: CategoryEdit) => {
    setSavingId(cat.id);
    try {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        setSavingId(null);
        return;
      }
      const supabase = createClient();
      await supabase
        .from("categories")
        .update({
          name_he: cat.name_he,
          h1_he: cat.h1_he,
          seo_title: cat.seo_title,
          seo_description: cat.seo_description,
          intro_he: cat.intro_he,
          display_order: Number(cat.display_order),
        })
        .eq("id", cat.id);
      await fetch("/api/admin/revalidate", { method: "POST" });
    } finally {
      setSavingId(null);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCat.name_he.trim() || !newCat.slug.trim()) return;
    const cleanSlug = newCat.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const created: CategoryEdit = {
      id: cleanSlug,
      slug: cleanSlug,
      name_he: newCat.name_he.trim(),
      h1_he: newCat.h1_he.trim() || newCat.name_he.trim(),
      seo_title: newCat.seo_title.trim() || `${newCat.name_he.trim()} | מלכה לוי`,
      seo_description: newCat.seo_description.trim(),
      intro_he: newCat.intro_he.trim(),
      display_order: Number(newCat.display_order) || categories.length + 1,
    };

    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const supabase = createClient();
      await supabase.from("categories").insert({
        slug: created.slug,
        legacy_path: `/${created.slug}`,
        name_he: created.name_he,
        h1_he: created.h1_he,
        seo_title: created.seo_title,
        seo_description: created.seo_description,
        intro_he: created.intro_he,
        display_order: created.display_order,
      });
      await fetch("/api/admin/revalidate", { method: "POST" });
    }

    setCategories((prev) => [...prev, created]);
    setCreating(false);
    setNewCat({
      name_he: "",
      slug: "",
      h1_he: "",
      seo_title: "",
      seo_description: "",
      intro_he: "",
      display_order: categories.length + 2,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold text-[#171321]">ניהול קטגוריות וקטלוגים</h1>
          <p className="mt-1 text-sm text-slate-600">
            הוספת קטלוגים חדשים, עריכת כותרות H1, תגיות SEO, טקסט מבוא וסדר תצוגה.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating(true)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>הוסף קטלוג חדש</span>
        </button>
      </div>

      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-purple-100 pb-3">
              <h2 className="text-lg font-bold text-[#171321]">הוספת קטלוג / קטגוריה חדשה</h2>
              <button
                type="button"
                onClick={() => setCreating(false)}
                aria-label="סגירה"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">שם הקטלוג *</label>
                  <input
                    type="text"
                    required
                    value={newCat.name_he}
                    onChange={(e) => setNewCat({ ...newCat, name_he: e.target.value })}
                    placeholder="למשל: מתנות לחג"
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Slug באנגלית *</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={newCat.slug}
                    onChange={(e) => setNewCat({ ...newCat, slug: e.target.value })}
                    placeholder="holiday-gifts"
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">כותרת H1 בדף</label>
                <input
                  type="text"
                  value={newCat.h1_he}
                  onChange={(e) => setNewCat({ ...newCat, h1_he: e.target.value })}
                  placeholder="מתנות ממותגות לחג לעובדים ולקוחות"
                  className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">תיאור SEO</label>
                <input
                  type="text"
                  value={newCat.seo_description}
                  onChange={(e) => setNewCat({ ...newCat, seo_description: e.target.value })}
                  className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setCreating(false)}
                  className="min-h-[44px] rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700"
                >
                  ביטול
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-[#4A1D6E] px-5 text-sm font-bold text-white hover:bg-[#351252]"
                >
                  צור קטלוג
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">
          טוען קטגוריות...
        </div>
      ) : (
        <div className="space-y-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 pb-3">
                <div>
                  <span className="font-mono text-xs text-[#7A49A5]">/catalog/{cat.slug}</span>
                  <h2 className="text-lg font-bold text-[#171321]">{cat.name_he}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleSave(cat)}
                  disabled={savingId === cat.id}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252] disabled:opacity-60"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>{savingId === cat.id ? "שומר..." : "שמור שינויים"}</span>
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">שם בתפריט</label>
                  <input
                    type="text"
                    value={cat.name_he}
                    onChange={(e) => updateField(cat.id, "name_he", e.target.value)}
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">כותרת H1 בדף</label>
                  <input
                    type="text"
                    value={cat.h1_he}
                    onChange={(e) => updateField(cat.id, "h1_he", e.target.value)}
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">SEO Title</label>
                  <input
                    type="text"
                    value={cat.seo_title}
                    onChange={(e) => updateField(cat.id, "seo_title", e.target.value)}
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">סדר תצוגה</label>
                  <input
                    type="number"
                    value={cat.display_order}
                    onChange={(e) => updateField(cat.id, "display_order", Number(e.target.value))}
                    className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">SEO Description</label>
                <input
                  type="text"
                  value={cat.seo_description}
                  onChange={(e) => updateField(cat.id, "seo_description", e.target.value)}
                  className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
