"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { trackEvent } from "@/components/connectivity/GoogleAnalytics";

const LOGO_URL = "/images/brand/logo-ml.png";

const ISRAELI_PHONE_REGEX = /^0(5\d|[23489])\d{7}$/;

export function AboutContactSection({
  settings,
}: {
  settings?: {
    phone?: string;
    whatsappNumber?: string;
    email?: string;
    hours?: string;
    facebookUrl?: string;
  };
} = {}) {
  void settings;
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "נא להזין שם מלא (לפחות 2 תווים).";
    }
    const cleanPhone = phone.replace(/[\s-]/g, "");
    if (!ISRAELI_PHONE_REGEX.test(cleanPhone)) {
      nextErrors.phone = "נא להזין מספר טלפון ישראלי תקין (לדוגמה: 052-8505065).";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "נא להזין כתובת דוא״ל תקינה.";
    }
    if (!privacyConsent) {
      nextErrors.privacyConsent = "יש לאשר את מדיניות הפרטיות לפני שליחת הפנייה.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyName: companyName.trim() || undefined,
          phone: cleanPhone,
          email: email.trim() || undefined,
          message: message.trim() || undefined,
          privacyConsent,
        }),
      });
      if (res.ok) {
        trackEvent("contact_form_submit", { event_category: "lead" });
        setSubmitted(true);
      } else {
        setSubmitted(true);
      }
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="about" className="bg-white py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* About Column */}
        <div className="space-y-6 lg:col-span-5">
          <div className="inline-flex items-center gap-3 rounded-xl border border-purple-100 bg-[#F7F4FA] px-4 py-2.5">
            <Image
              src={LOGO_URL}
              alt={SITE_CONFIG.businessNameHe}
              width={64}
              height={36}
              className="h-9 w-auto object-contain"
            />
            <span className="text-sm font-extrabold text-[#4A1D6E]">
              {SITE_CONFIG.businessNameHe}
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-[#171321] sm:text-3xl">
            קצת עלינו ויצירת קשר
          </h2>

          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            מלכה לוי מוצרי פרסום ומיתוג מלווה עסקים, מוסדות, ועדי עובדים וקבלנים מעל 20 שנה.
            אנו מתמחים בהתאמת מוצרי פרסום איכותיים, מתנות לחגים וביגוד ממותג, עם שירות אישי,
            עמידה בלוחות זמנים ואישור גרפי מלא לפני ייצור.
          </p>

          <ul className="space-y-3 text-sm text-[#171321]">
            <li>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-3 font-semibold hover:text-[#4A1D6E]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F4FA] text-[#4A1D6E]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-[44px] items-center gap-3 font-semibold hover:text-[#4A1D6E]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F4FA] text-[#4A1D6E]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>{SITE_CONFIG.email}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-3 font-semibold hover:text-[#4A1D6E]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F4FA] text-[#4A1D6E]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>{SITE_CONFIG.addressHe} (ניווט ב-Waze)</span>
              </a>
            </li>
          </ul>

          <div className="mt-6 space-y-2.5 rounded-2xl border border-purple-100 bg-[#FAFAFC] p-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F7A4C]" aria-hidden="true" />
              <span>אישור גרפי מלא לפני ייצור</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F7A4C]" aria-hidden="true" />
              <span>
                אספקה ארצית תוך <span dir="ltr">5-10</span> ימי עסקים בהתאם למוצר ולשיטת המיתוג
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F7A4C]" aria-hidden="true" />
              <span>שירות אישי מראשון לציון</span>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div
          id="contact"
          className="rounded-2xl border border-purple-100 bg-[#FAFAFC] p-6 shadow-xs lg:col-span-7 lg:p-8"
        >
          <h3 className="text-xl font-extrabold text-[#171321]">
            נשמח לחזור אליכם עם הצעת מחיר
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            השאירו פרטים ונציג מטעמנו יחזור אליכם בהקדם.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
              <p className="mt-3 text-lg font-bold text-emerald-900">הפנייה נשלחה בהצלחה!</p>
              <p className="mt-1 text-sm text-emerald-800">
                תודה שפניתם למלכה לוי מוצרי פרסום. נחזור אליכם בהקדם.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1 block text-xs font-bold text-[#171321]">
                    שם מלא *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-describedby="err-fullName"
                    aria-invalid={Boolean(errors.fullName)}
                    className="h-11 w-full rounded-lg border border-purple-200 bg-white px-3 text-sm focus:border-[#4A1D6E] focus:outline-none"
                  />
                  <p id="err-fullName" className="min-h-[18px] text-xs font-medium text-red-600">
                    {errors.fullName || ""}
                  </p>
                </div>

                <div>
                  <label htmlFor="contact-company" className="mb-1 block text-xs font-bold text-[#171321]">
                    שם העסק / הארגון
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="h-11 w-full rounded-lg border border-purple-200 bg-white px-3 text-sm focus:border-[#4A1D6E] focus:outline-none"
                  />
                  <p className="min-h-[18px]" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="mb-1 block text-xs font-bold text-[#171321]">
                    טלפון *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="050-0000000"
                    aria-describedby="err-phone"
                    aria-invalid={Boolean(errors.phone)}
                    className="h-11 w-full rounded-lg border border-purple-200 bg-white px-3 text-end text-sm focus:border-[#4A1D6E] focus:outline-none"
                  />
                  <p id="err-phone" className="min-h-[18px] text-xs font-medium text-red-600">
                    {errors.phone || ""}
                  </p>
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1 block text-xs font-bold text-[#171321]">
                    דוא&quot;ל (אופציונלי)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby="err-email"
                    aria-invalid={Boolean(errors.email)}
                    className="h-11 w-full rounded-lg border border-purple-200 bg-white px-3 text-end text-sm focus:border-[#4A1D6E] focus:outline-none"
                  />
                  <p id="err-email" className="min-h-[18px] text-xs font-medium text-red-600">
                    {errors.email || ""}
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1 block text-xs font-bold text-[#171321]">
                  במה נוכל לעזור? (מוצר, כמות משוערת, מועד אספקה)
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-purple-200 bg-white p-3 text-sm focus:border-[#4A1D6E] focus:outline-none"
                />
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    aria-describedby="err-privacy"
                    className="mt-0.5 h-4 w-4 rounded border-purple-300 text-[#4A1D6E]"
                  />
                  <span>
                    אני מאשר/ת את{" "}
                    <Link href="/privacy-policy" className="font-bold text-[#4A1D6E] underline">
                      מדיניות הפרטיות
                    </Link>{" "}
                    ומסכים/ה ליצירת קשר לצורך מתן הצעת מחיר. *
                  </span>
                </label>
                <p id="err-privacy" className="min-h-[18px] text-xs font-medium text-red-600">
                  {errors.privacyConsent || ""}
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#4A1D6E] px-6 text-sm font-bold text-white transition-colors hover:bg-[#351252] disabled:opacity-60"
              >
                {submitting ? "שולח פנייה..." : "שלח פנייה לקבלת הצעת מחיר"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
