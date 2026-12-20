"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { MessageCircle, Download, Phone, Mail, Trash2 } from "lucide-react";

interface LeadRow {
  id: string;
  type: "contact" | "quote";
  full_name: string;
  company_name: string | null;
  phone: string | null;
  email: string | null;
  message: string | null;
  items_json: Array<{ sku: string; nameHe: string; quantity: number }>;
  logo_file_path: string | null;
  status: "new" | "in_progress" | "quoted" | "won" | "archived";
  created_at: string;
}

const STATUS_LABELS: Record<LeadRow["status"], string> = {
  new: "חדש",
  in_progress: "בטיפול",
  quoted: "נשלחה הצעה",
  won: "נסגר בהצלחה",
  archived: "ארכיון",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        setLeads([
          {
            id: "mock-lead-1",
            type: "quote",
            full_name: "דנה כהן",
            company_name: "טק-סולושנס בע״מ",
            phone: "054-1234567",
            email: "dana@techsolutions.co.il",
            message: "נשמח להצעת מחיר כולל חריטת לייזר על הבקבוקים.",
            items_json: [
              { sku: "HP0042", nameHe: "בקבוק תרמי נירוסטה בולט 500 מ״ל", quantity: 100 },
              { sku: "OF0001", nameHe: "מחברת מנהלים A5 כריכה קשה + עט", quantity: 100 },
            ],
            logo_file_path: null,
            status: "new",
            created_at: new Date().toISOString(),
          },
          {
            id: "mock-lead-2",
            type: "contact",
            full_name: "אבי לוי",
            company_name: "ועד עובדים צפון",
            phone: "052-7654321",
            email: null,
            message: "מתעניינים במארזי מתנה לחג ל-250 עובדים.",
            items_json: [],
            logo_file_path: null,
            status: "in_progress",
            created_at: new Date(Date.now() - 86400000).toISOString(),
          },
        ]);
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });
      if (data) setLeads(data as LeadRow[]);
      setLoading(false);
    }
    load();
  }, []);

  const updateStatus = async (id: string, status: LeadRow["status"]) => {
    const supabase = createClient();
    await supabase.from("leads").update({ status }).eq("id", id);
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const downloadLogo = async (path: string) => {
    const supabase = createClient();
    const { data } = await supabase.storage
      .from("customer-logos")
      .createSignedUrl(path, 60);
    if (data?.signedUrl) {
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    } else {
      alert("לא ניתן להפיק קישור הורדה לקובץ.");
    }
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm("האם למחוק פנייה זו לצמיתות?")) return;
    setLeads((prev) => prev.filter((l) => l.id !== id));
    const supabase = createClient();
    await supabase.from("leads").delete().eq("id", id);
  };

  const formatWhatsAppReply = (lead: LeadRow) => {
    const cleanPhone = (lead.phone || "").replace(/\D/g, "").replace(/^0/, "972");
    const text = `שלום ${lead.full_name}, תודה שפנית אל מלכה לוי מוצרי פרסום לגבי פנייתך באתר. אשמח לסייע!`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
        <h1 className="text-2xl font-bold text-[#171321]">פניות והצעות מחיר (Mini-CRM)</h1>
        <p className="mt-1 text-sm text-slate-600">
          כל הפניות מטופס צור קשר ומסל הצעת המחיר, כולל קבצי לוגו וסטטוס טיפול.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">
          טוען פניות...
        </div>
      ) : leads.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">
          אין פניות להצגה עדיין.
        </div>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        lead.type === "quote"
                          ? "bg-[#4A1D6E] text-white"
                          : "bg-[#F7F4FA] text-[#4A1D6E]"
                      }`}
                    >
                      {lead.type === "quote" ? "בקשת הצעת מחיר" : "צור קשר"}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Intl.DateTimeFormat("he-IL", {
                        timeZone: "Asia/Jerusalem",
                        weekday: "long",
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      }).format(new Date(lead.created_at))}
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-[#171321]">
                    {lead.full_name}
                    {lead.company_name ? ` — ${lead.company_name}` : ""}
                  </h2>
                  <div className="mt-1 flex flex-wrap gap-4 text-sm text-slate-600">
                    {lead.phone && (
                      <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1 hover:text-[#4A1D6E]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>{lead.phone}</span>
                      </a>
                    )}
                    {lead.email && (
                      <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1 hover:text-[#4A1D6E]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{lead.email}</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={lead.status}
                    onChange={(e) => updateStatus(lead.id, e.target.value as LeadRow["status"])}
                    aria-label="סטטוס פנייה"
                    className="h-11 rounded-lg border border-purple-200 bg-white px-3 text-sm font-medium"
                  >
                    {Object.entries(STATUS_LABELS).map(([val, label]) => (
                      <option key={val} value={val}>
                        {label}
                      </option>
                    ))}
                  </select>

                  {lead.phone && (
                    <a
                      href={formatWhatsAppReply(lead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#168A43] px-4 text-sm font-bold text-white hover:bg-[#127337]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>מענה בוואטסאפ</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => deleteLead(lead.id)}
                    aria-label={`מחק פנייה של ${lead.full_name}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>מחק</span>
                  </button>
                </div>
              </div>

              {lead.message && (
                <p className="rounded-lg bg-[#F7F4FA] p-3 text-sm text-[#171321]">
                  {lead.message}
                </p>
              )}

              {lead.items_json && lead.items_json.length > 0 && (
                <div className="rounded-lg border border-purple-100 p-3">
                  <p className="mb-2 text-xs font-bold text-[#4A1D6E]">מוצרים מבוקשים:</p>
                  <ul className="space-y-1 text-sm">
                    {lead.items_json.map((item, idx) => (
                      <li key={idx}>
                        • <span className="font-mono font-bold">{item.sku}</span> — {item.nameHe} (כמות: {item.quantity})
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {lead.logo_file_path && (
                <button
                  type="button"
                  onClick={() => downloadLogo(lead.logo_file_path!)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-purple-200 px-4 text-sm font-semibold text-[#4A1D6E] hover:bg-[#F7F4FA]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>הורדת קובץ לוגו מצורף</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
