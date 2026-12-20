import { NextResponse } from "next/server";
import { z } from "zod";
import { dispatchLeadNotifications } from "@/lib/email";
import { insertLeadToNeon } from "@/lib/leads-db";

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

    let dbOk = false;
    try {
      const dbRes = await insertLeadToNeon({
        leadType: "quote",
        fullName: data.fullName,
        companyName: data.companyName,
        phone: data.phone,
        email: data.email || undefined,
        message: data.message,
        items: data.items,
      });
      dbOk = dbRes.ok;
      if (!dbRes.ok) {
        console.error("[/api/quote] Neon insert failed:", dbRes.error);
      }
    } catch (err) {
      console.error("[/api/quote] Neon exception:", err);
    }

    let emailOk = false;
    try {
      const emailRes = await dispatchLeadNotifications({
        type: "quote",
        fullName: data.fullName,
        companyName: data.companyName,
        phone: data.phone,
        email: data.email || undefined,
        message: data.message,
        items: data.items,
        sourceUrl: req.headers.get("referer") || undefined,
      });
      emailOk = emailRes.ok;
    } catch (err) {
      console.error("[/api/quote] Email exception:", err);
    }

    if (!dbOk && !emailOk) {
      return NextResponse.json(
        { error: "אירעה שגיאה בשמירת בקשת הצעת המחיר. נסו שוב או פנו אלינו בוואטסאפ." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "אירעה שגיאה בשליחת בקשת הצעת המחיר." },
      { status: 500 }
    );
  }
}
