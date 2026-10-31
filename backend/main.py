"""
אקדמיית הרכש הדיגיטלית - שרת FastAPI ראשי
"""
import os
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import chat, systems, tips, kb

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 אקדמיית הרכש הדיגיטלית - שרת מופעל")
    yield
    print("🛑 שרת נכבה")


app = FastAPI(
    title="אקדמיית הרכש הדיגיטלית",
    description="מערכת תמיכה חכמה למערכות רכש ממשלתיות",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    # ALLOWED_ORIGINS: רשימה מופרדת בפסיקים של כתובות frontend נוספות (למשל כתובת Vercel)
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"]
    + [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "").split(",") if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/api/chat", tags=["chat"])
app.include_router(tips.router, prefix="/api/tips", tags=["tips"])
app.include_router(systems.router, prefix="/api/systems", tags=["systems"])
app.include_router(kb.router, prefix="/api/kb", tags=["kb"])


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "אקדמיית הרכש הדיגיטלית"}


@app.get("/")
async def root():
    return {"message": "ברוכים הבאים לאקדמיית הרכש הדיגיטלית", "docs": "/docs"}
