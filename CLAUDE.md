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

---

## חוקי עבודה — לקרוא לפני כל פגישה

### פרוטוקול פתיחה — Claude שואל תמיד:
1. מה הסקופ הסגור של הפגישה?
2. האם יש קבצי מקור (PPTX/PDF/DOCX) שלא שיתפת?
3. יש screenshot/דוגמה ויזואלית?
4. מהי הגדרת "סיים"?

### ארכיטקטורת Frontend — סטנדרט מחייב

**4 מערכות:** Yotam | Yahalom | Tichur | Mirav
**3 טאבים לכל:** הכרות (overview) | תקלות (faults) | כניסה (login)
**2 סוגי משתמשים:** משרד | ספק

**כשמשנים טאב במערכת אחת → לבדוק ולתקן את אותו הטאב בכל 4 המערכות.**

### OverviewTab — תבנית מחייבת
- Accordion סגור כברירת מחדל (`openId = null`)
- כרטיסים ממוספרים עם numbered badge כחול-סגול
- תוכן מורחב: concept + images[] (clickable) + steps[] + dont[] (שים לב)
- תמיכה בשני סוגי משתמשים: `userType === 'משרד' ? ministryModules : supplierModules`

### FaultsTab — תבנית מחייבת
- חיפוש חופשי + accordion
- category badge + title + concept preview
- תוכן: steps[] ordered list + dont[] troubleshoot box

### Pipeline תוכן — סדר חובה
1. קבל קבצי מקור (לפני הכל)
2. נתח פערים (קיים vs חסר)
3. עדכן JSON: structure + content + images[] ביחד
4. חלץ תמונות → `/public/kb/[system]-images/`
5. עדכן ContentViewer + בדיקת consistency

### כללי תוכן
- **אסור להמציא** — רק מה שסופק
- images[]: נתיבים `"/kb/[system]-images/[name].png"`
- תמונות: min 500×300px, MD5 dedup (filter >2 appearances = template)
- Script עם עברית: לכתוב לקובץ .py, אסור `python -c "...עברית..."`
