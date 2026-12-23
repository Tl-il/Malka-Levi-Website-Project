"use client";

import { useEffect, useState } from "react";

interface SearchLogRow {
  query: string;
  count: number;
  last_searched: string;
}

export default function AdminSearchesPage() {
  const [logs, setLogs] = useState<SearchLogRow[]>([]);

  useEffect(() => {
    fetch("/api/admin/cms?entity=search_logs", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: SearchLogRow[] }) => setLogs(d.items || []))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">חיפושים ללא תוצאות</h1>
      <div className="space-y-2">
        {logs.length === 0 ? (
          <p className="text-sm text-slate-500">אין עדיין חיפושים ריקים מתועדים.</p>
        ) : (
          logs.map((l) => (
            <div key={l.query} className="flex items-center justify-between rounded-xl border border-purple-100 bg-white p-4 text-sm">
              <span className="font-bold text-[#171321]">{l.query}</span>
              <span className="text-xs text-slate-500">{l.count} חיפושים</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
