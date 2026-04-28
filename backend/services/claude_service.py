"""
שירות Claude AI - ניהול תקשורת עם מודלי Claude
"""
import os
from typing import AsyncGenerator
from anthropic import AsyncAnthropic

TECHNICAL_TERMS = {
    "שגיאה", "באג", "תקלה", "API", "אינטגרציה", "הרשאות", "גישה",
    "מסד נתונים", "שרת", "תצורה", "הגדרות", "אימות", "הצפנה",
    "ממשק", "פרוטוקול", "exception", "timeout", "authentication",
    "ניהול תפקידים", "workflow", "אוטומציה", "rollback",
}

MODEL_FAST = "claude-haiku-4-5-20251001"
MODEL_FULL = "claude-opus-4-6"
SIMPLE_QUESTION_MAX_LEN = 60


def is_simple_question(question: str) -> bool:
    """שאלות קצרות וללא מונחים טכניים → מודל מהיר"""
    if len(question) >= SIMPLE_QUESTION_MAX_LEN:
        return False
    return not any(term.lower() in question.lower() for term in TECHNICAL_TERMS)


class ClaudeService:
    def __init__(self):
        api_key = os.getenv("ANTHROPIC_API_KEY")
        if not api_key:
            raise ValueError("ANTHROPIC_API_KEY לא הוגדר בקובץ .env")
        self.client = AsyncAnthropic(api_key=api_key)

    async def stream_response(
        self,
        question: str,
        system_prompt: str,
        system_id: str,
    ) -> AsyncGenerator[str, None]:
        """שידור תשובה בזמן אמת עם ניתוב חכם בין מודלים"""
        model = MODEL_FAST if is_simple_question(question) else MODEL_FULL

        request_params = {
            "model": model,
            "max_tokens": 4096,
            "system": [
                {
                    "type": "text",
                    "text": system_prompt,
                    "cache_control": {"type": "ephemeral"},  # חיסכון עלויות
                }
            ],
            "messages": [{"role": "user", "content": question}],
        }

        # Adaptive thinking רק במודל opus
        if model == MODEL_FULL:
            request_params["thinking"] = {"type": "adaptive"}

        async with self.client.messages.stream(**request_params) as stream:
            async for text_chunk in stream.text_stream:
                yield text_chunk
