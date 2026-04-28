"""
נתיב השיחה - ממשק SSE לשאלות ותשובות עם Claude AI
"""
import json
import os
from typing import AsyncGenerator, Literal

import aiofiles
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from services.claude_service import ClaudeService

router = APIRouter()
claude_service = ClaudeService()

TAB_TO_FILE = {
    "הכרת המערכת": "overview",
    "תקלות": "faults",
    "כניסה למערכת": "login",
    "פניות נפוצות": "requests",
    "מדריך ספקים": "supplier",
    "מדריך משרד": "ministry",
    "כלי עזר": "tools",
}

# Extra context files always loaded alongside the main tab
EXTRA_CONTEXT_FILES = ["faults_real", "requests", "faults_qa", "tender_writing"]


class ChatRequest(BaseModel):
    question: str
    system_id: str
    tab: str
    user_type: Literal["משרד", "ספק"]


async def load_knowledge(system_id: str, tab: str) -> str:
    filename = TAB_TO_FILE.get(tab, tab)
    base = os.path.normpath(
        os.path.join(os.path.dirname(__file__), "..", "data", "systems", system_id)
    )
    parts = []

    # Load main tab file
    main_path = os.path.join(base, f"{filename}.md")
    if os.path.exists(main_path):
        async with aiofiles.open(main_path, encoding="utf-8") as f:
            parts.append(await f.read())
    else:
        parts.append(f"# {system_id}\nמידע על לשונית {tab} טרם נטען.")

    # Load extra context files (skip if same as main or already loaded)
    for extra in EXTRA_CONTEXT_FILES:
        if extra == filename:
            continue
        extra_path = os.path.join(base, f"{extra}.md")
        if os.path.exists(extra_path):
            async with aiofiles.open(extra_path, encoding="utf-8") as f:
                parts.append(await f.read())

    return "\n\n---\n\n".join(parts)


def build_system_prompt(knowledge: str, user_type: str, system_name: str) -> str:
    return f"""אתה סוכן תמיכה מומחה של אקדמיית הרכש הדיגיטלית.
תפקידך לעזור ל{user_type} עם מערכת {system_name}.

## כללים
- ענה תמיד בעברית תקינה ומקצועית
- היה ממוקד ומדויק – אל תמציא מידע
- אם אינך יודע, אמור זאת בכנות
- פרק תשובות מורכבות לצעדים ממוספרים
- אם נדרשת הסלמה,ציין זאת בבירור

## בסיס הידע
{knowledge}"""


ESCALATION_SIGNALS = [
    "אינני יודע", "לא ברור לי", "מומלץ לפנות", "יש לבדוק עם",
    "אין לי מידע", "פנה ל", "צור קשר עם", "מעבר לידיעתי",
]


def assess_escalation(text: str, user_type: str) -> tuple[bool, str]:
    needs = any(s in text for s in ESCALATION_SIGNALS)
    if not needs:
        return False, ""
    target = "מנהל הרכש הארגוני" if user_type == "משרד" else "מוקד שירות ספקים – 1-800-500-400"
    return True, target


async def sse_generator(request: ChatRequest, knowledge: str) -> AsyncGenerator[str, None]:
    system_prompt = build_system_prompt(knowledge, request.user_type, request.system_id)
    collected = []
    try:
        async for chunk in claude_service.stream_response(
            question=request.question,
            system_prompt=system_prompt,
            system_id=request.system_id,
        ):
            collected.append(chunk)
            yield f"data: {json.dumps({'type': 'text', 'content': chunk}, ensure_ascii=False)}\n\n"
    except Exception as e:
        yield f"data: {json.dumps({'type': 'error', 'content': str(e)}, ensure_ascii=False)}\n\n"

    full_text = "".join(collected)
    escalation_needed, escalation_target = assess_escalation(full_text, request.user_type)
    yield f"data: {json.dumps({'type': 'done', 'escalation_needed': escalation_needed, 'escalation_target': escalation_target}, ensure_ascii=False)}\n\n"


@router.post("/stream")
async def chat_stream(request: ChatRequest):
    if not request.question.strip():
        raise HTTPException(status_code=400, detail="השאלה אינה יכולה להיות ריקה")
    if len(request.question) > 2000:
        raise HTTPException(status_code=400, detail="השאלה ארוכה מדי")

    knowledge = await load_knowledge(request.system_id, request.tab)
    return StreamingResponse(
        sse_generator(request, knowledge),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
