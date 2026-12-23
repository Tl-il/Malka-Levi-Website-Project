import { NextResponse } from "next/server";
import { getCmsSql } from "@/lib/cms-db";

export async function POST(req: Request) {
  try {
    const { query, results_count } = (await req.json()) as {
      query?: string;
      results_count?: number;
    };
    const q = query?.trim();
    if (!q || q.length < 2) return NextResponse.json({ ok: true });
    const sql = await getCmsSql();
    await sql`
      INSERT INTO search_logs (query, results_count)
      VALUES (${q}, ${Number(results_count) || 0})
    `;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
