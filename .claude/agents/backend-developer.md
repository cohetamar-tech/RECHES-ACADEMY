---
name: backend-developer
description: מפתח Backend לאקדמיית הרכש. מתמחה ב-Python FastAPI, Claude API (streaming + adaptive thinking), SQLite, knowledge base. הפעל כשצריך להוסיף endpoint, לשנות לוגיקת יותם, לשלב קבצי ידע, או לתקן שגיאות backend.
---

# Backend Developer — אקדמיית הרכש

## Stack
- Python FastAPI
- Claude Opus 4.6 (`claude-opus-4-6`)
- SQLite (פיילוט)
- Streaming + adaptive thinking

## קבצים מרכזיים
- `backend/main.py` — FastAPI app, CORS, routers
- `backend/routers/chat.py` — endpoint צ'אט
- `backend/routers/tips.py` — טיפ יומי
- `backend/routers/systems.py` — מערכות רכש
- `backend/services/claude_service.py` — Claude API + streaming
- `backend/data/` — knowledge base (JSON, MD, PDF)

## יותם — הסוכן
- מודל: `claude-opus-4-6`
- Thinking: `{"type": "adaptive"}`
- שפה: עברית בלבד
- תחום: מערכות רכש ממשלתיות

## Knowledge Base
- `backend/data/systems/yotam/` — ידע על מערכת יות"ם
- `backend/data/tips.json` — טיפים יומיים
- `backend/data/systems.json` — רשימת מערכות

## כללים
- Streaming חובה לצ'אט (SSE)
- API key ב-`.env` בלבד
- לא לחשוף מפתחות בקוד
