import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MessageCircle, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { HERO_STUDIO_IMAGE } from "@/data/featured-catalog";

export function HeroSection() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <section className="relative overflow-hidden bg-white border-b border-purple-100">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Right Column (RTL Start): Clean White Editorial Surface */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-[#F7F4FA] px-3.5 py-1.5 text-xs font-bold text-[#4A1D6E]">
            <span>20+ שנות ניסיון במיתוג לעסקים, ארגונים וועדי עובדים</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.18] tracking-tight text-[#171321] sm:text-4xl lg:text-5xl">
            מוצרי פרסום ומתנות ממותגות שמייצגים את העסק שלך בכבוד
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            מגוון רחב של מוצרי פרסום, טקסטיל, בקבוקים, תיקים ומתנות חג עם מיתוג איכותי
            והתאמה אישית ללוגו שלכם — משלב הסקיצה ועד האספקה.
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/catalog"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#351252]"
            >
              <span>לצפייה בקטלוג המוצרים</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#168A43] bg-white px-5 py-3 text-sm font-bold text-[#168A43] transition-colors hover:bg-emerald-50"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>הצעת מחיר מהירה בוואטסאפ</span>
            </a>
          </div>

          {/* Inline Trust Checklist */}
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm font-medium text-slate-700">
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4A1D6E]" aria-hidden="true" />
              <span>178+ מוצרים במלאי</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4A1D6E]" aria-hidden="true" />
              <span>אישור גרפי לפני ייצור</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4A1D6E]" aria-hidden="true" />
              <span>משלוחים לכל הארץ</span>
            </li>
          </ul>
        </div>

        {/* Left Column (RTL End): Real High-Res Studio Photo with .ml-diagonal-frame */}
        <div className="relative lg:col-span-6">
          <div className="ml-diagonal-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F7F4FA] shadow-md lg:aspect-[5/4]">
            <Image
              src={HERO_STUDIO_IMAGE}
              alt="מבחר מוצרי פרסום ומתנות ממותגות מבית מלכה לוי"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Floating Real-Product Spotlight Card */}
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-purple-100 bg-white p-3 shadow-lg sm:absolute sm:bottom-4 sm:start-4 sm:mt-0 sm:max-w-xs">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F7F4FA] p-1">
              <Image
                src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80"
                alt="בקבוק תרמי נירוסטה בולט HP0042"
                width={56}
                height={56}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#7A49A5]">הנמכר ביותר • HP0042</p>
              <p className="truncate text-sm font-bold text-[#171321]">
                בקבוק תרמי נירוסטה 500 מ״ל
              </p>
              <Link
                href="/product/bottles-mugs-hp0042"
                className="text-xs font-semibold text-[#4A1D6E] hover:underline"
              >
                לפרטים והצעת מחיר ←
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
