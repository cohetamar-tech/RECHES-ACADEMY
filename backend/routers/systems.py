"""
נתיב מערכות רכש
"""
import json
import os
from fastapi import APIRouter, HTTPException

router = APIRouter()
SYSTEMS_FILE = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "data", "systems.json"))


def load_systems() -> list[dict]:
    if not os.path.exists(SYSTEMS_FILE):
        return []
    with open(SYSTEMS_FILE, encoding="utf-8") as f:
        return json.load(f)


@router.get("")
async def get_all_systems():
    systems = load_systems()
    return {
        "systems": systems,
        "total": len(systems),
        "active": sum(1 for s in systems if s.get("status") == "active"),
    }


@router.get("/{system_id}")
async def get_system(system_id: str):
    system = next((s for s in load_systems() if s.get("id") == system_id), None)
    if not system:
        raise HTTPException(status_code=404, detail=f"מערכת '{system_id}' לא נמצאה")
    return system
