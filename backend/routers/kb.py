"""
KB Router - מגיש נתוני Knowledge Base מובנים
"""
import json
import os
from fastapi import APIRouter, HTTPException, Query

router = APIRouter()

KB_DIR = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "data", "kb"))


def load_kb(system_id: str) -> dict:
    path = os.path.join(KB_DIR, f"{system_id}.json")
    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail=f"KB for '{system_id}' not found")
    with open(path, encoding="utf-8") as f:
        return json.load(f)


@router.get("/{system_id}/overview")
async def get_overview(system_id: str):
    kb = load_kb(system_id)
    return kb.get("system", {}).get("systemBackground", {})


@router.get("/{system_id}/modules")
async def get_modules(system_id: str):
    kb = load_kb(system_id)
    return {
        "modules": kb.get("modules", []),
        "categories": kb.get("categories", []),
    }


@router.get("/{system_id}/search")
async def search_modules(system_id: str, q: str = Query(..., min_length=1)):
    kb = load_kb(system_id)
    modules = kb.get("modules", [])
    q_lower = q.lower()

    results = []
    for m in modules:
        score = 0
        searchable = " ".join([
            m.get("kbTitle", ""),
            m.get("concept", ""),
            " ".join(m.get("keywords", [])),
            " ".join(m.get("whenToUse", [])),
        ]).lower()

        if q_lower in searchable:
            score += 2
        for word in q_lower.split():
            if word in searchable:
                score += 1

        if score > 0:
            results.append({**m, "_score": score})

    results.sort(key=lambda x: x["_score"], reverse=True)
    return {"results": results, "total": len(results), "query": q}


@router.get("/{system_id}/faq")
async def get_faq(system_id: str):
    kb = load_kb(system_id)
    return kb.get("system", {}).get("systemBackground", {}).get("faq", [])
