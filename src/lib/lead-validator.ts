import { z } from "zod";

export const leadSubmissionSchema = z
  .object({
    fullName: z.string().trim().min(2, "נא להזין שם מלא (לפחות 2 תווים)"),
    companyName: z.string().trim().max(120).optional(),
    phone: z
      .string()
      .trim()
      .optional()
      .refine((v) => !v || /^0[2-9]\d{7,8}$/.test(v.replace(/[\s-]/g, "")), "מספר טלפון ישראלי לא תקין"),
    email: z.string().trim().email('כתובת דוא"ל לא תקינה').optional().or(z.literal("")),
    message: z.string().trim().max(2000).optional(),
    privacyConsent: z.literal(true, {
      errorMap: () => ({ message: "יש לאשר את מדיניות הפרטיות לפני השליחה" }),
    }),
    turnstileToken: z.string().min(1).optional(),
  })
  .refine((data) => Boolean(data.phone || data.email), {
    message: 'נא להזין לפחות טלפון או כתובת דוא"ל כדי שנוכל לחזור אליך',
    path: ["phone"],
  });

export type LeadSubmissionInput = z.infer<typeof leadSubmissionSchema>;
