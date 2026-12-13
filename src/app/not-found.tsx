import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section
      dir="rtl"
      className="flex min-h-[60vh] items-center justify-center bg-[#FAFAFC] px-4 py-16"
    >
      <div className="mx-auto max-w-lg rounded-2xl border border-purple-100 bg-white p-8 text-center shadow-xs sm:p-10">
        <p className="font-mono text-5xl font-extrabold text-[#4A1D6E]">404</p>
        <h1 className="mt-4 text-2xl font-extrabold text-[#171321] sm:text-3xl">
          העמוד שחיפשתם לא נמצא
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          ייתכן שהקישור שגוי או שהעמוד הועבר. תוכלו לחזור לדף הבית או לעבור לקטלוג המוצרים המלא שלנו.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#4A1D6E] px-6 text-sm font-bold text-white transition-colors hover:bg-[#3A1557]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span>חזרה לדף הבית</span>
          </Link>
          <Link
            href="/catalog"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#4A1D6E] bg-white px-6 text-sm font-bold text-[#4A1D6E] transition-colors hover:bg-[#F7F4FA]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>לקטלוג המוצרים</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
