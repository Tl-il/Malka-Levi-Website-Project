import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { getEnvVar } from "./env";

export interface LeadRecord {
  id: string;
  lead_type: "contact" | "quote";
  full_name: string;
  company_name: string | null;
  phone: string | null;
  email: string | null;
  message: string | null;
  items_json: Array<{ sku: string; nameHe: string; quantity: number }>;
  logo_file_path: string | null;
  status: "new" | "in_progress" | "quoted" | "closed";
  created_at: string;
}

async function getSql() {
  const url = (await getEnvVar("DATABASE_URL"))?.trim();
  if (!url) return null;
  return neon(url);
}

async function ensureLeadsTable(sql: NeonQueryFunction<false, false>) {
  await sql`
    CREATE TABLE IF NOT EXISTS leads (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      lead_type TEXT NOT NULL DEFAULT 'contact',
      full_name TEXT NOT NULL,
      company_name TEXT,
      phone TEXT,
      email TEXT,
      message TEXT,
      items_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      logo_file_path TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function insertLeadToNeon(input: {
  leadType: "contact" | "quote";
  fullName: string;
  companyName?: string;
  phone: string;
  email?: string;
  message?: string;
  items?: Array<{ sku: string; nameHe: string; quantity: number }>;
}): Promise<{ ok: boolean; error?: string }> {
  const sql = await getSql();
  if (!sql) {
    return { ok: false, error: "DATABASE_URL is not configured" };
  }
  await ensureLeadsTable(sql);
  const itemsJson = JSON.stringify(input.items ?? []);
  await sql`
    INSERT INTO leads (lead_type, full_name, company_name, phone, email, message, items_json, status)
    VALUES (
      ${input.leadType},
      ${input.fullName},
      ${input.companyName || null},
      ${input.phone},
      ${input.email || null},
      ${input.message || null},
      ${itemsJson}::jsonb,
      'new'
    )
  `;
  return { ok: true };
}

export async function getLeadsFromNeon(): Promise<LeadRecord[]> {
  const sql = await getSql();
  if (!sql) return [];
  await ensureLeadsTable(sql);
  const rows = await sql`
    SELECT id, lead_type, full_name, company_name, phone, email, message, items_json, logo_file_path, status, created_at
    FROM leads
    ORDER BY created_at DESC
    LIMIT 200
  `;
  return rows as unknown as LeadRecord[];
}

export async function updateLeadStatusInNeon(id: string, status: string): Promise<void> {
  const sql = await getSql();
  if (!sql) return;
  await sql`UPDATE leads SET status = ${status} WHERE id = ${id}::uuid`;
}

export async function deleteLeadFromNeon(id: string): Promise<void> {
  const sql = await getSql();
  if (!sql) return;
  await sql`DELETE FROM leads WHERE id = ${id}::uuid`;
}
