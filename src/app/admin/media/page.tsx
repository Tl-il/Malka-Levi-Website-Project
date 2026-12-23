"use client";

import { useEffect, useState } from "react";
import { Upload, Trash2 } from "lucide-react";

interface MediaItem {
  id: string;
  filename: string;
  url_or_data: string;
  alt_he: string;
}

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [altHe, setAltHe] = useState("");

  const load = () => {
    fetch("/api/admin/cms?entity=media_assets", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: MediaItem[] }) => setItems(d.items || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.readAsDataURL(file);
    });
    await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "media_assets",
        data: { filename: file.name, url_or_data: dataUrl, alt_he: altHe || file.name },
      }),
    });
    setAltHe("");
    load();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "media_assets", id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">ספריית מדיה מרכזית</h1>
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-purple-100 bg-white p-5">
        <input
          type="text"
          placeholder="טקסט חלופי (alt) בעברית"
          value={altHe}
          onChange={(e) => setAltHe(e.target.value)}
          className="min-h-[44px] flex-1 rounded-xl border border-purple-200 px-3 text-sm"
        />
        <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white">
          <Upload className="h-4 w-4" /> העלאת תמונה
          <input type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((m) => (
          <div key={m.id} className="rounded-2xl border border-purple-100 bg-white p-3 shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.url_or_data} alt={m.alt_he} className="h-32 w-full rounded-xl object-contain" />
            <div className="mt-2 flex items-center justify-between">
              <p className="truncate text-xs font-bold">{m.alt_he}</p>
              <button type="button" onClick={() => handleDelete(m.id)} className="text-red-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
