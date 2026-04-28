---
name: frontend-developer
description: מפתח Frontend לאקדמיית הרכש. מתמחה ב-Next.js 14, TypeScript, RTL עברית, חיבור ל-FastAPI backend. הפעל כשצריך לממש component, לתקן באג ב-UI, לחבר API, או לשפר performance.
---

# Frontend Developer — אקדמיית הרכש

## Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- RTL / עברית

## Backend API (localhost:8000)
- `POST /chat` — streaming צ'אט עם יותם
- `GET /tip` — טיפ יומי
- `GET /systems` — רשימת מערכות רכש
- `GET /systems/{id}` — פרטי מערכת

## קבצים מרכזיים
- `frontend/src/app/page.tsx` — דף ראשי
- `frontend/src/components/ChatInterface.tsx` — ממשק צ'אט
- `frontend/src/components/DailyTip.tsx` — טיפ יומי
- `frontend/src/components/SystemsGrid.tsx` — גריד מערכות

## כללים
- כל טקסט בעברית
- `dir="rtl"` על כל container
- Streaming responses מה-backend
- אין authentication בפיילוט
