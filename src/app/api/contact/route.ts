import { NextResponse } from "next/server";
import { z } from "zod";
import { dispatchLeadNotifications } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "נא להזין שם מלא (לפחות 2 תווים)."),
  companyName: z.string().trim().optional(),
  phone: z
    .string()
    .trim()
    .regex(/^0(5\d|[23489])\d{7}$/, "נא להזין מספר טלפון ישראלי תקין."),
  email: z.string().trim().email("נא להזין כתובת דוא״ל תקינה.").optional().or(z.literal("")),
  message: z.string().trim().optional(),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: "יש לאשר את מדיניות הפרטיות." }),
  }),
  website: z.string().optional(), // Honeypot
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = checkRateLimit(ip, 5, 10 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "יותר מדי בקשות. נסו שוב בעוד מספר דקות." }, { status: 429 });
  }

  try {
    const body = await req.json();
    if (body?.website) {
      return NextResponse.json({ ok: true });
    }

    const turnstileOk = await verifyTurnstileToken(body?.turnstileToken);
    if (!turnstileOk) {
      return NextResponse.json({ error: "אימות אבטחה נכשל. נסו שוב." }, { status: 400 });
    }

    const parsed = contactSchema.safeParse(body);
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
        type: "contact",
        full_name: data.fullName,
        company_name: data.companyName || null,
        phone: data.phone,
        email: data.email || null,
        message: data.message || null,
        status: "new",
        source_url: req.headers.get("referer") || null,
      });
    }

    await dispatchLeadNotifications({
      type: "contact",
      fullName: data.fullName,
      companyName: data.companyName,
      phone: data.phone,
      email: data.email || undefined,
      message: data.message,
      sourceUrl: req.headers.get("referer") || undefined,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "אירעה שגיאה בשליחת הפנייה. נסו שוב." },
      { status: 500 }
    );
  }
}
