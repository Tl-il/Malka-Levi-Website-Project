import Link from "next/link";
import { SITE_CONFIG, LEGACY_CATEGORIES } from "@/data/site-config";

export function Footer() {
  return (
    <footer className="bg-[#171321] text-slate-200 mt-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <h2 className="text-lg font-bold text-white">{SITE_CONFIG.businessNameHe}</h2>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            מעל 20 שנות ניסיון במיתוג עסקי ומוצרי פרסום לחברות, ארגונים ואירועים.
          </p>
          <p className="mt-4 text-sm text-slate-300">{SITE_CONFIG.addressHe}</p>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">קטגוריות מוצרים</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {LEGACY_CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/catalog/${cat.slug}`} className="hover:text-white transition-colors">
                  {cat.nameHe}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">יצירת קשר ומידע</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href={SITE_CONFIG.phoneHref} className="hover:text-white">טלפון: {SITE_CONFIG.phoneDisplay}</a></li>
            <li><a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">דוא&quot;ל: {SITE_CONFIG.email}</a></li>
            <li><a href={SITE_CONFIG.wazeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">ניווט ב-Waze</a></li>
            <li><a href={SITE_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">עמוד הפייסבוק הרשמי</a></li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
            <Link href="/accessibility" className="hover:text-white">הצהרת נגישות</Link>
            <Link href="/privacy" className="hover:text-white">מדיניות פרטיות</Link>
            <Link href="/terms" className="hover:text-white">תקנון האתר</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {SITE_CONFIG.businessNameHe}. כל הזכויות שמורות.
      </div>
    </footer>
  );
}
