"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, MessageCircle, Send, Upload, CheckCircle2 } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { trackEvent } from "@/components/connectivity/GoogleAnalytics";
import { BRANDING_METHOD_LABELS } from "@/data/catalog";
import { SITE_CONFIG } from "@/data/site-config";

const ISRAELI_PHONE_REGEX = /^0(5\d|[23489])\d{7}$/;

export default function QuotePage() {
  const { items, updateQuantity, removeItem, clearCart } = useQuoteCart();
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [logoFileName, setLogoFileName] = useState<string | null>(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsAppUrl = () => {
    const lines = items.map(
      (i) => `• ${i.nameHe} (מק״ט ${i.sku}) — כמות: ${i.quantity} יח׳`
    );
    const text = `שלום מלכה לוי, אשמח לקבל הצעת מחיר עבור המוצרים הבאים:\n${lines.join("\n")}${
      fullName ? `\n\nשם: ${fullName}` : ""
    }${companyName ? `\nחברה: ${companyName}` : ""}`;
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, logo: "גודל הקובץ חורג מ-10MB." }));
      return;
    }
    setErrors((prev) => ({ ...prev, logo: "" }));
    setLogoFileName(file.name);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (items.length === 0) {
      nextErrors.items = "סל הצעת המחיר ריק. הוסיפו מוצרים מהקטלוג.";
    }
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "נא להזין שם מלא.";
    }
    const cleanPhone = phone.replace(/[\s-]/g, "");
    if (!ISRAELI_PHONE_REGEX.test(cleanPhone)) {
      nextErrors.phone = "נא להזין מספר טלפון ישראלי תקין.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "נא להזין כתובת דוא״ל תקינה.";
    }
    if (!privacyConsent) {
      nextErrors.privacyConsent = "יש לאשר את מדיניות הפרטיות.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyName: companyName.trim() || undefined,
          phone: cleanPhone,
          email: email.trim() || undefined,
          message: message.trim() || undefined,
          items: items.map((i) => ({
            sku: i.sku,
            nameHe: i.nameHe,
            quantity: i.quantity,
          })),
          privacyConsent,
        }),
      });
      if (res.ok) {
        trackEvent("quote_form_submit", {
          event_category: "lead",
          items_count: items.length,
        });
        clearCart();
        setSubmitted(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-extrabold text-emerald-900">
            בקשת הצעת המחיר נשלחה בהצלחה!
          </h1>
          <p className="mt-2 text-sm text-emerald-800">
            נחזור אליכם בהקדם עם הצעה מסודרת ואישור גרפי לפני ייצור.
          </p>
          <Link
            href="/catalog"
            className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-[#4A1D6E] px-6 text-sm font-bold text-white"
          >
            חזרה לקטלוג המוצרים
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAFAFC] py-8 lg:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <header className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs">
          <h1 className="text-2xl font-extrabold text-[#171321] sm:text-3xl">
            סל הצעת מחיר
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            עדכנו כמויות, צרפו לוגו (אופציונלי) ושלחו לקבלת הצעת מחיר מסודרת במייל או בוואטסאפ.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-7">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-purple-100 bg-white p-10 text-center">
                <p className="text-base font-bold text-[#171321]">סל הצעת המחיר שלך ריק כרגע.</p>
                <Link
                  href="/catalog"
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#4A1D6E] px-6 text-sm font-bold text-white"
                >
                  עבור לקטלוג המוצרים
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={`${item.sku}-${item.selectedColorHe || ""}-${item.brandingMethod || ""}`}
                  className="flex flex-wrap items-center gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-xs"
                >
                  <div className="relative h-20 w-20 shrink-0 rounded-lg bg-[#FAFAFC] p-1">
                    <Image
                      src={item.imageUrl}
                      alt={item.nameHe}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-bold text-[#4A1D6E]">{item.sku}</p>
                    <h2 className="truncate text-sm font-bold text-[#171321]">{item.nameHe}</h2>
                    {(item.selectedColorHe || item.brandingMethod) && (
                      <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-600">
                        {item.selectedColorHe && (
                          <span className="rounded bg-[#F7F4FA] px-2 py-0.5 font-medium text-[#4A1D6E]">
                            צבע: {item.selectedColorHe}
                          </span>
                        )}
                        {item.brandingMethod && (
                          <span className="rounded bg-[#F7F4FA] px-2 py-0.5 font-medium text-[#4A1D6E]">
                            מיתוג: {BRANDING_METHOD_LABELS[item.brandingMethod] ?? item.brandingMethod}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.sku, item.quantity - 10)}
                      aria-label="הפחת כמות"
                      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-purple-200 text-[#4A1D6E]"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-12 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.sku, item.quantity + 10)}
                      aria-label="הגדל כמות"
                      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-purple-200 text-[#4A1D6E]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.sku)}
                    aria-label={`הסר ${item.nameHe}`}
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Submission Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-3 rounded-2xl border border-purple-100 bg-white p-6 shadow-xs lg:col-span-5"
          >
            <h2 className="text-lg font-extrabold text-[#171321]">פרטי התקשרות</h2>

            <div>
              <label htmlFor="q-name" className="mb-1 block text-xs font-bold">שם מלא *</label>
              <input
                id="q-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
              />
              <p className="min-h-[18px] text-xs text-red-600">{errors.fullName || ""}</p>
            </div>

            <div>
              <label htmlFor="q-company" className="mb-1 block text-xs font-bold">שם חברה / ארגון</label>
              <input
                id="q-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="q-phone" className="mb-1 block text-xs font-bold">טלפון *</label>
              <input
                id="q-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 w-full rounded-lg border border-purple-200 px-3 text-end text-sm"
              />
              <p className="min-h-[18px] text-xs text-red-600">{errors.phone || ""}</p>
            </div>

            <div>
              <label htmlFor="q-email" className="mb-1 block text-xs font-bold">דוא&quot;ל</label>
              <input
                id="q-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                }}
                onBlur={() => {
                  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                    setErrors((prev) => ({ ...prev, email: "נא להזין כתובת דוא״ל תקינה." }));
                  }
                }}
                aria-invalid={Boolean(errors.email)}
                className="h-11 w-full rounded-lg border border-purple-200 px-3 text-end text-sm"
              />
              {errors.email && <p className="mt-1 text-xs font-semibold text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">צירוף לוגו (אופציונלי — SVG, PDF, PNG, JPG עד 10MB)</label>
              <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-purple-300 bg-[#F7F4FA] px-3 text-xs font-semibold text-[#4A1D6E]">
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>{logoFileName || "בחר קובץ לוגו"}</span>
                <input
                  type="file"
                  accept=".svg,.pdf,.png,.jpg,.jpeg"
                  onChange={handleLogoSelect}
                  className="sr-only"
                />
              </label>
              <p className="min-h-[18px] text-xs text-red-600">{errors.logo || ""}</p>
            </div>

            <div>
              <label htmlFor="q-msg" className="mb-1 block text-xs font-bold">הערות נוספות</label>
              <textarea
                id="q-msg"
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-purple-200 p-3 text-sm"
              />
            </div>

            <label className="flex items-start gap-2 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) => setPrivacyConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4"
              />
              <span>
                אני מאשר/ת את{" "}
                <Link href="/privacy-policy" className="font-bold text-[#4A1D6E] underline">
                  מדיניות הפרטיות
                </Link>
                . *
              </span>
            </label>
            <p className="min-h-[18px] text-xs text-red-600">{errors.privacyConsent || errors.items || ""}</p>

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-4 text-sm font-bold text-white hover:bg-[#351252] disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? "שולח..." : "שלח בקשה להצעת מחיר"}</span>
            </button>

            {items.length > 0 && (
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#168A43] bg-white px-4 text-sm font-bold text-[#168A43] hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>שלח רשימת מוצרים בוואטסאפ</span>
              </a>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
