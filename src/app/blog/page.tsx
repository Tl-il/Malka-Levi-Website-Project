import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "מאמרים ומדריכים",
  description:
    "מאמרים, טיפים ומדריכים מקצועיים לבחירת מוצרי פרסום, מתנות ממותגות ושיטות מיתוג לעסקים וארגונים מבית מלכה לוי.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    url: "/blog",
    images: [
      {
        url: "/images/brand/hero-office.webp",
        width: 1200,
        height: 630,
        alt: `מאמרים ומדריכים - ${SITE_CONFIG.businessNameHe}`,
      },
    ],
  },
};

const ARTICLES = [
  {
    slug: "how-to-choose-corporate-gifts",
    title: "איך לבחור מתנות ממותגות לעובדים וללקוחות?",
    excerpt:
      "מדריך מעשי לבחירת מוצרי פרסום שימושיים שמחזקים את המותג ונשארים על שולחן העבודה לאורך זמן.",
    category: "מתנות לעסקים",
    readTime: "3 דקות קריאה",
    href: "/catalog",
  },
  {
    slug: "branding-methods-guide",
    title: "חריטת לייזר, הדפסת UV או רקמה: איזו שיטת מיתוג מתאימה למוצר שלכם?",
    excerpt:
      "סקירה קצרה של שיטות המיתוג המרכזיות והתאמתן לחומרי גלם שונים כמו מתכת, טקסטיל, פלסטיק וזכוכית.",
    category: "שיטות מיתוג",
    readTime: "4 דקות קריאה",
    href: "/catalog/bottles-mugs",
  },
  {
    slug: "conference-giveaways-checklist",
    title: "צ׳ק-ליסט להזמנת מוצרי פרסום לכנסים ותערוכות",
    excerpt:
      "לוחות זמנים, הכנת קובץ לוגו וקטורי ואישור סקיצה לפני ייצור כדי שהכול יגיע בזמן לאירוע.",
    category: "כנסים ואירועים",
    readTime: "3 דקות קריאה",
    href: "/contact",
  },
];

export default function BlogPage() {
  return (
    <div dir="rtl" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F7F4FA] px-3.5 py-1 text-xs font-bold text-[#4A1D6E]">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>מרכז הידע של מלכה לוי</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#171321] sm:text-4xl">
          מאמרים ומדריכים למוצרי פרסום ומיתוג
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4A4358]">
          טיפים מקצועיים, מדריכי שיטות מיתוג ורעיונות למתנות עסקיות שיעזרו לכם לבחור נכון
          עבור העובדים, הלקוחות והכנסים של הארגון.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col justify-between rounded-2xl border border-purple-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#5E4A75]">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="text-lg font-bold leading-snug text-[#171321]">
                {article.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A4358]">
                {article.excerpt}
              </p>
            </div>
            <div className="mt-6 border-t border-purple-50 pt-4">
              <Link
                href={article.href}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4A1D6E] hover:text-[#7A49A5]"
              >
                <span>למידע ומוצרים רלוונטיים</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
