# אקדמיית הרכש הדיגיטלית

## מה הפרויקט הזה?
מערכת דיגיטלית לתמיכה ברכש — עם סוכן AI בשם **יותם** שעונה לשאלות על מערכות רכש בעברית.

## מבנה התיקיות

```
אקדמיית הרכש/
├── rechesh-academy/        ← קוד הפרויקט המלא
│   ├── backend/            ← Python FastAPI + Claude API
│   │   ├── main.py         ← שרת ראשי, endpoints
│   │   ├── chat.py         ← לוגיקת צ'אט עם יותם (Claude Opus 4-6)
│   │   ├── tips.py         ← טיפ יומי
│   │   ├── knowledge/      ← בסיס הידע של יותם
│   │   └── .env            ← ANTHROPIC_API_KEY (לא לשתף!)
│   ├── frontend/           ← Next.js RTL עברית
│   │   └── src/app/        ← דפים ו-components
│   ├── start.bat           ← הפעלה בלחיצה אחת
│   └── README.md
└── יותם/                   ← מקורות תוכן לסוכן יותם
    ├── מדריך-חדש.pdf
    ├── דוח פניות בנושא יותם.csv
    └── attachments.zip
```

## Stack טכנולוגי
- **Backend**: Python FastAPI + Claude Opus 4.6 עם streaming + adaptive thinking
- **Frontend**: Next.js 14 עם RTL עברית
- **DB**: SQLite (פיילוט) → PostgreSQL (ייצור)
- **AI Model**: `claude-opus-4-6` עם `thinking: {type: "adaptive"}`

## הפעלה מהירה
```bash
# 1. הגדר API key ב: rechesh-academy/backend/.env
# 2. לחץ פעמיים על: rechesh-academy/start.bat
# 3. פתח: http://localhost:3000
```

## מצב נוכחי
- [x] Backend מלא עם Claude streaming
- [x] Frontend עם UI עברי + RTL
- [x] סוכן יותם עם בסיס ידע
- [x] טיפ יומי מתחלף
- [ ] שילוב קבצי יותם (PDF/CSV) לבסיס הידע
- [ ] הזדהות (הוחלט לא לכלול בפיילוט)

## הערות חשובות
- הפרויקט מיועד לפיילוט — SQLite מספיק לשלב זה
- תוכן תיקיית `יותם/` צריך להיטמע ל-knowledge base של הסוכן
- RTL מלא — כל הטקסטים בעברית
