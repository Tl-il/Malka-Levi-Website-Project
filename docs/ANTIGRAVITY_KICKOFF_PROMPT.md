# הנחיות פתיחה ופרומפט הנעה ל-VS Code + Antigravity
## שלב 1: סידור הקבצים בפרויקט לפני שמתחילים
פתח תיקיית פרויקט חדשה ב-VS Code (למשל malka-levi-web) וסדר בה את 5 הקבצים שהכנו בדיוק במבנה הבא:

malka-levi-web/
├── .agent/
│   └── rules/
│       └── malka-levi-rules.md
└── docs/
├── malka-levi-ai-coder-execution-plan.md
├── malka-levi-website-td.md
└── malka-levi-option-1-signature.html


## שלב 2: פרומפט ההנעה להדבקה ב-Antigravity (Phase 1)
העתק והדבק את הטקסט הבא ישירות לצ'אט של Antigravity:

קרא בעיון את כל המסמכים הבאים בפרויקט לפני שאתה כותב שורת קוד אחת:
1. .agent/rules/malka-levi-rules.md
2. docs/malka-levi-ai-coder-execution-plan.md
3. docs/malka-levi-website-td.md
4. docs/malka-levi-option-1-signature.html (רפרנס העיצוב המאושר - Option 1 Signature)

עבוד בצורה שיטתית לפי תוכנית העבודה ב-docs/malka-levi-ai-coder-execution-plan.md:
- התחל כעת ב-Phase 1 בלבד (סעיפים 1.1 עד 1.5).
- בסיום כל סעיף שהושלם ואומת, סמן אותו כ-[x] בתוך docs/malka-levi-ai-coder-execution-plan.md.
- אל תעבור ל-Phase 2 לפני שאתה מריץ ומאמת את ה-Phase 1 Gate (בנייה נקייה עם npm run build ללא שגיאות TypeScript/ESLint ואימות הפניות 301).
- בסיום Phase 1 הצג לי סיכום קצר של מה שבוצע ותוצאות בדיקת ה-Gate, והמתן לאישור שלי לפני Phase 2.


## שלב 3: פרומפט מעבר משלב לשלב (Phase 2 עד Phase 9)
אחרי שכל שלב מאושר, שלח ל-Antigravity:

מצוין. המשך כעת ל-Phase [מספר השלב הבא] מתוך docs/malka-levi-ai-coder-execution-plan.md.
הקפד על כל חוקי .agent/rules/malka-levi-rules.md (עברית RTL מלאה, Anti-AI-Slop לפי Option 1 Signature, מובייל ראשון, נגישות ת"י 5568 AA ואבטחה).
סמן [x] על כל סעיף שהושלם, אמת את ה-Phase Gate של השלב, ועצור לסיכום לפני המעבר לשלב הבא.

