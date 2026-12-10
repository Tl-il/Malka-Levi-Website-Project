import Link from "next/link";
import Image from "next/image";
import { Phone, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

const LOGO_URL =
  "https://irp.cdn-website.com/87e2c9e0/dms3rep/multi/opt/%D7%9C%D7%95%D7%92%D7%95-156w.png";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-purple-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label={SITE_CONFIG.businessNameHe}>
          <Image
            src={LOGO_URL}
            alt={SITE_CONFIG.businessNameHe}
            width={78}
            height={44}
            className="h-11 w-auto object-contain"
            priority
          />
          <div className="hidden sm:block">
            <span className="block text-base font-extrabold text-[#4A1D6E] leading-tight">
              {SITE_CONFIG.shortNameHe}
            </span>
            <span className="block text-xs text-slate-600">מוצרי פרסום ומיתוג</span>
          </div>
        </Link>

        <nav aria-label="ניווט ראשי" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
          <Link href="/catalog" className="hover:text-[#4A1D6E] transition-colors">קטלוג מוצרים</Link>
          <Link href="/#branding-methods" className="hover:text-[#4A1D6E] transition-colors">טכניקות מיתוג</Link>
          <Link href="/#about" className="hover:text-[#4A1D6E] transition-colors">אודות</Link>
          <Link href="/#contact" className="hover:text-[#4A1D6E] transition-colors">צור קשר</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-purple-200 px-3 py-2 text-sm font-semibold text-[#4A1D6E] hover:bg-[#F7F4FA]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <Link
            href="/#contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#4A1D6E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#351252] transition-colors"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>להצעת מחיר</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
