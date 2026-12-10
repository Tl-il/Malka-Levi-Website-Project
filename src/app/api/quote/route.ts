import { NextResponse } from "next/server";
import { z } from "zod";
import { dispatchLeadNotifications } from "@/lib/email";

const quoteSchema = z.object({
  fullName: z.string().trim().min(2, "נא להזין שם מלא."),
  companyName: z.string().trim().optional(),
  phone: z
    .string()
    .trim()
    .regex(/^0(5\d|[23489])\d{7}$/, "נא להזין מספר טלפון ישראלי תקין."),
  email: z.string().trim().email("נא להזין כתובת דוא״ל תקינה.").optional().or(z.literal("")),
  message: z.string().trim().optional(),
  items: z
    .array(
      z.object({
        sku: z.string(),
        nameHe: z.string(),
        quantity: z.number().int().min(1),
      })
    )
    .min(1, "יש לבחור לפחות מוצר אחד."),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: "יש לאשר את מדיניות הפרטיות." }),
  }),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = quoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { createAdminClient } = await import("@/lib/supabase/admin");
      const supabase = createAdminClient();
      await supabase.from("leads").insert({
        type: "quote",
        full_name: data.fullName,
        company_name: data.companyName || null,
        phone: data.phone,
        email: data.email || null,
        message: data.message || null,
        items_json: data.items,
        status: "new",
        source_url: req.headers.get("referer") || null,
      });
    }

    await dispatchLeadNotifications({
      type: "quote",
      fullName: data.fullName,
      companyName: data.companyName,
      phone: data.phone,
      email: data.email || undefined,
      message: data.message,
      items: data.items,
      sourceUrl: req.headers.get("referer") || undefined,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "אירעה שגיאה בשליחת בקשת הצעת המחיר." },
      { status: 500 }
    );
  }
}
