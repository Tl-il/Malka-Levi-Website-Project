import { Resend } from "resend";
import { SITE_CONFIG } from "@/data/site-config";
import { getEnvVar } from "./env";

interface LeadEmailPayload {
  type: "contact" | "quote";
  fullName: string;
  companyName?: string;
  phone: string;
  email?: string;
  message?: string;
  items?: Array<{ sku: string; nameHe: string; quantity: number }>;
  sourceUrl?: string;
}

export async function dispatchLeadNotifications(
  payload: LeadEmailPayload
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = await getEnvVar("RESEND_API_KEY");
  const toEmail = (await getEnvVar("LEADS_TO_EMAIL")) || SITE_CONFIG.email;
  const webhookUrl = await getEnvVar("CRM_WEBHOOK_URL");

  const subject =
    payload.type === "quote"
      ? `בקשת הצעת מחיר חדשה מהאתר - ${payload.fullName}`
      : `פנייה חדשה מטופס צור קשר - ${payload.fullName}`;

  const itemsHtml =
    payload.items && payload.items.length > 0
      ? `<h3>מוצרים מבוקשים:</h3><ul>${payload.items
          .map((i) => `<li><strong>${i.sku}</strong> - ${i.nameHe} (כמות: ${i.quantity})</li>`)
          .join("")}</ul>`
      : "";

  const formattedDateTime = new Intl.DateTimeFormat("he-IL", {
    timeZone: "Asia/Jerusalem",
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  const html = `
    <div dir="rtl" style="font-family: Arial, sans-serif; color: #171321; line-height: 1.6;">
      <h2 style="color: #4A1D6E;">${subject}</h2>
      <p><strong>תאריך ושעה:</strong> ${formattedDateTime}</p>
      <p><strong>שם מלא:</strong> ${payload.fullName}</p>
      ${payload.companyName ? `<p><strong>חברה / ארגון:</strong> ${payload.companyName}</p>` : ""}
      <p><strong>טלפון:</strong> ${payload.phone}</p>
      ${payload.email ? `<p><strong>דוא״ל:</strong> ${payload.email}</p>` : ""}
      ${payload.message ? `<p><strong>הודעה:</strong> ${payload.message}</p>` : ""}
      ${itemsHtml}
      ${payload.sourceUrl ? `<p style="font-size:12px;color:#64748b;">מקור: ${payload.sourceUrl}</p>` : ""}
    </div>
  `;

  let emailOk = false;
  let emailError: string | undefined;

  if (apiKey) {
    try {
      const resend = new Resend(apiKey);
      const sendRes = await resend.emails.send({
        from: "מלכה לוי אתר <leads@malka-levi.co.il>",
        to: [toEmail],
        subject,
        html,
      });
      if (sendRes.error) {
        emailError = sendRes.error.message;
        console.error("[Resend] primary email error:", sendRes.error);
      } else {
        emailOk = true;
      }

      if (payload.email) {
        await resend.emails.send({
          from: "מלכה לוי מוצרי פרסום <leads@malka-levi.co.il>",
          to: [payload.email],
          subject: "פנייתך התקבלה - מלכה לוי מוצרי פרסום ומיתוג",
          html: `
            <div dir="rtl" style="font-family: Arial, sans-serif; color: #171321; line-height: 1.6;">
              <h2 style="color: #4A1D6E;">שלום ${payload.fullName},</h2>
              <p>תודה שפנית אל מלכה לוי מוצרי פרסום ומיתוג. פנייתך התקבלה בהצלחה ונחזור אליך בהקדם.</p>
              <p>למענה מהיר ניתן ליצור קשר גם בטלפון/וואטסאפ: ${SITE_CONFIG.phoneDisplay}</p>
            </div>
          `,
        });
      }
    } catch (err) {
      emailError = err instanceof Error ? err.message : "Unknown Resend error";
      console.error("[Resend] exception:", err);
    }
  } else {
    emailError = "RESEND_API_KEY is not configured";
    console.error("[Resend] RESEND_API_KEY is missing");
  }

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("[CRM Webhook] error:", err);
    }
  }

  return { ok: emailOk, error: emailError };
}
