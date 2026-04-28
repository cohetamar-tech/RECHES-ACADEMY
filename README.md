# אקדמיית הרכש הדיגיטלית 🏛️

מרכז ידע חכם לעובדי מוקד הרכש הממשלתי (מוקד ענבל).

## הרצה מהירה

### דרישות מוקדמות
- Python 3.11+
- Node.js 18+
- מפתח API של Anthropic

---

## Backend (FastAPI)

```bash
cd backend

# התקנת תלויות
pip install -r requirements.txt

# הגדרת מפתח API
copy .env.example .env
# פתח את .env ועדכן: ANTHROPIC_API_KEY=sk-ant-...

# הפעלת השרת
uvicorn main:app --reload --port 8000
```

השרת יעלה בכתובת: http://localhost:8000
תיעוד API: http://localhost:8000/docs

---

## Frontend (Next.js)

```bash
cd frontend

# התקנת תלויות
npm install

# הפעלה במצב פיתוח
npm run dev
```

הממשק יעלה בכתובת: http://localhost:3000

---

## מבנה הפרויקט

```
rechesh-academy/
├── backend/
│   ├── main.py                    # FastAPI app ראשי
│   ├── requirements.txt
│   ├── .env.example
│   ├── routers/
│   │   ├── chat.py                # SSE streaming + AI
│   │   ├── tips.py                # טיפים יומיים
│   │   └── systems.py             # מערכות רכש
│   ├── services/
│   │   └── claude_service.py      # Claude API + smart routing
│   └── data/
│       ├── systems.json           # הגדרות מערכות
│       ├── tips.json              # בסיס ידע טיפים
│       └── systems/
│           └── yotam/
│               ├── metadata.json
│               ├── overview.md    # הכרת המערכת
│               ├── faults.md      # תקלות נפוצות
│               └── login.md       # כניסה למערכת
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx           # דף ראשי
    │   │   ├── layout.tsx         # RTL Hebrew layout
    │   │   └── globals.css        # עיצוב גלובלי
    │   ├── components/
    │   │   ├── DailyTip.tsx       # טיפ יומי
    │   │   ├── SearchBar.tsx      # חיפוש חכם
    │   │   ├── SystemCard.tsx     # כרטיס מערכת
    │   │   ├── SystemsGrid.tsx    # גריד מערכות
    │   │   ├── ChatInterface.tsx  # ממשק שיחה
    │   │   └── SystemModal.tsx    # מודל מערכת
    │   └── lib/
    │       └── api.ts             # API client
    └── package.json
```

---

## ארכיטקטורה טכנית

| שכבה | טכנולוגיה | הסבר |
|------|-----------|-------|
| Frontend | Next.js 14 + Tailwind CSS | RTL עברי מלא, SSE streaming |
| Backend | Python FastAPI | async, SSE responses |
| AI - שאלות מורכבות | Claude Opus 4.6 | `thinking: adaptive` |
| AI - שאלות פשוטות | Claude Haiku 4.5 | חיסכון בעלויות |
| ידע | Markdown files | קל לעדכון ותחזוקה |
| Caching | Prompt caching | חיסכון עד 90% בעלות |

### ניתוב חכם בין מודלים
- שאלות קצרות (<60 תווים) ללא מונחים טכניים → **Haiku 4.5** (מהיר וזול)
- שאלות ארוכות / טכניות / מורכבות → **Opus 4.6** (חכם יותר)

---

## הוספת מערכות עתידיות

לכל מערכת חדשה יש ליצור:

```
backend/data/systems/{system_id}/
├── metadata.json
├── overview.md
├── faults.md
└── login.md
```

ולעדכן את `data/systems.json` עם `"status": "active"`.

---

## פיילוט נוכחי

✅ **יותם** - מערכת ניהול ספקים (פעיל)
🔜 זירת האתגרים
🔜 הליך הרכש
🔜 הסעדה
🔜 יהלום
🔜 מירב
🔜 תיחורים
🔜 קטלוג
