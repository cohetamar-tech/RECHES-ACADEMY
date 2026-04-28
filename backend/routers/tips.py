"""
נתיב טיפים יומיים
"""
import json
import os
from datetime import date
from typing import Optional
from fastapi import APIRouter, HTTPException, Query

router = APIRouter()
TIPS_FILE = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "data", "tips.json"))


def load_tips() -> list[dict]:
    if not os.path.exists(TIPS_FILE):
        return []
    with open(TIPS_FILE, encoding="utf-8") as f:
        return json.load(f)


@router.get("/daily")
async def get_daily_tip(system_id: Optional[str] = Query(default="yotam")):
    """טיפ יומי מתחלף לפי תאריך"""
    tips = [t for t in load_tips() if t.get("system_id") == system_id]
    if not tips:
        raise HTTPException(status_code=404, detail=f"אין טיפים למערכת '{system_id}'")
    idx = date.today().toordinal() % len(tips)
    return {"tip": tips[idx], "date": date.today().isoformat(), "total": len(tips)}


@router.get("/all")
async def get_all_tips(
    system_id: Optional[str] = Query(default="yotam"),
    category: Optional[str] = Query(default=None),
):
    tips = [t for t in load_tips() if t.get("system_id") == system_id]
    if category:
        tips = [t for t in tips if t.get("category") == category]
    return {"tips": tips, "total": len(tips)}
