# מלכה לוי - מוצרי פרסום ומיתוג (Next.js 15 + Supabase + Antigravity)
## התחלה מהירה ב-VS Code
- הורד את התיקייה Malka-Levi-Website-Project מ-Google Drive ופתח אותה ב-VS Code.
- התקן חבילות בטרמינל: npm install
- העתק את קובץ משתני הסביבה: cp .env.example .env.local
- פתח את Antigravity והדבק את פרומפט ההתנעה מתוך docs/ANTIGRAVITY_KICKOFF_PROMPT.md
- הרץ שרת פיתוח: npm run dev
## מבנה התיקיות
- .agent/rules/malka-levi-rules.md - חוקי עבודה קבועים ל-Antigravity
- docs/ - מסמך אפיון וביקורת 3 ריצות, תוכנית ביצוע (9 שלבים), רפרנס עיצובי מאושר ופרומפט התנעה
- src/app/ - עמודי Next.js App Router, Layout RTL ו-CSS גלובלי
- src/components/layout/ - Header, Footer, WhatsAppFloat
- src/data/site-config.ts - נתוני העסק המאומתים ו-8 הקטגוריות
- src/lib/ - פונקציות עזר (WhatsApp builder, Zod lead validation, utils)
- src/types/index.ts - טיפוסי TypeScript מלאים לקטלוג, סל הצעת מחיר, לידים ונגישות
