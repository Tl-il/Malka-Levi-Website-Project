"use client";

import { useEffect, useState } from "react";

interface AuditRow {
  id: string;
  entity_type: string;
  action: string;
  summary_he: string;
  created_at: string;
}

export default function AdminAuditPage() {
  const [logs, setLogs] = useState<AuditRow[]>([]);

  useEffect(() => {
    fetch("/api/admin/cms?entity=audit", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { items?: AuditRow[] }) => setLogs(d.items || []))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#171321]">יומן שינויים ובריאות מערכת</h1>
      <div className="space-y-2">
        {logs.length === 0 ? (
          <p className="text-sm text-slate-500">אין עדיין רשומות ביומן השינויים.</p>
        ) : (
          logs.map((l) => (
            <div key={l.id} className="flex items-center justify-between rounded-xl border border-purple-100 bg-white p-4 text-sm">
              <span className="font-bold text-[#171321]">{l.summary_he}</span>
              <span className="text-xs text-slate-500">
                {new Date(l.created_at).toLocaleString("he-IL")}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
