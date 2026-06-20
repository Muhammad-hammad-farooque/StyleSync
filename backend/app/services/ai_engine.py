import json
from typing import Optional
import httpx
from app.config import settings

SKIN_TONE_PALETTES = {
    ("fair", "warm"): {"best": ["#FF7F50", "#FF6F61", "#FFD700", "#FFF5EE", "#C19A6B"], "avoid": ["#8B0000", "#4B0082"]},
    ("fair", "cool"): {"best": ["#B57EDC", "#FFC0CB", "#000080", "#C0C0C0", "#B0C4DE"], "avoid": ["#FF4500", "#FFD700"]},
    ("wheatish", "warm"): {"best": ["#E1AD01", "#808000", "#8B4513", "#800020", "#C19A6B"], "avoid": ["#FF69B4", "#00CED1"]},
    ("wheatish", "cool"): {"best": ["#008080", "#4169E1", "#4B0082", "#50C878"], "avoid": ["#FF6347", "#FFD700"]},
    ("brown", "warm"): {"best": ["#FFA500", "#FFFF00", "#FFFFFF", "#FFD700", "#FF0000"], "avoid": ["#ADD8E6", "#98FB98"]},
    ("brown", "cool"): {"best": ["#0047AB", "#800080", "#FF00FF", "#40E0D0"], "avoid": ["#FFA500", "#FFFF00"]},
    ("dark", "warm"): {"best": ["#FFA500", "#FF007F", "#FFFF00", "#FFFFFF"], "avoid": ["#808080", "#A0522D"]},
    ("dark", "cool"): {"best": ["#0066FF", "#00FF00", "#FF00FF", "#BF00FF"], "avoid": ["#FFD700", "#FF8C00"]},
}


def get_palette(skin_tone: str, undertone: str) -> dict:
    key = (skin_tone, undertone)
    if key in SKIN_TONE_PALETTES:
        return SKIN_TONE_PALETTES[key]
    return {"best": ["#FFFFFF", "#000000"], "avoid": []}


def _build_rating_prompt(top_color: str, bottom_color: str, shoes_color: str, skin_tone: str, undertone: str, occasion: str) -> str:
    return f"""Rate this outfit combination on a scale of 0-10.
Skin tone: {skin_tone}, undertone: {undertone}
Occasion: {occasion}
Top: {top_color}
Bottom: {bottom_color}
Shoes: {shoes_color}

Give me a JSON response with:
- "rating": float (0-10)
- "feedback": string (explanation)
- "breakdown": {{"color_harmony": float 0-10, "skin_compatibility": float 0-10, "coordination": float 0-10, "style_consistency": float 0-10}}

Only return JSON, no other text."""


def _build_suggestion_prompt(item_type: str, item_color: str, skin_tone: str, undertone: str, occasion: str, gender: str) -> str:
    return f"""Suggest a complete outfit to go with this selected item.

Selected: {item_type} in {item_color}
Gender: {gender}
Skin tone: {skin_tone}, undertone: {undertone}
Occasion: {occasion}

Give me a JSON response with:
- "top": {{"type": string, "color": string, "hex": string}}
- "bottom": {{"type": string, "color": string, "hex": string}}
- "shoes": {{"type": string, "color": string, "hex": string}}
- "accessories": [{{"type": string, "color": string, "hex": string}}] (2-3 items)
- "rating": float (0-10, how good this combo is)
- "tip": string (fashion advice explaining the coordination)

Only return JSON, no other text."""


async def call_gemini(prompt: str) -> dict:
    if not settings.GEMINI_API_KEY:
        return _fallback_rating()

    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={settings.GEMINI_API_KEY}"
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.2, "maxOutputTokens": 512},
    }

    async with httpx.AsyncClient(timeout=15) as client:
        resp = await client.post(url, json=payload)
        if resp.status_code != 200:
            return _fallback_rating()
        data = resp.json()
        text = data["candidates"][0]["content"]["parts"][0]["text"]
        text = text.strip().removeprefix("```json").removesuffix("```").strip()
        return json.loads(text)


def _fallback_rating() -> dict:
    return {
        "rating": 7.0,
        "feedback": "Good combination with balanced colors.",
        "breakdown": {"color_harmony": 7.0, "skin_compatibility": 7.0, "coordination": 7.0, "style_consistency": 7.0},
    }


async def rate_outfit(top_hex: str, bottom_hex: str, shoes_hex: str, skin_tone: str, undertone: str, occasion: str) -> dict:
    prompt = _build_rating_prompt(top_hex, bottom_hex, shoes_hex, skin_tone, undertone, occasion)
    return await call_gemini(prompt)


async def suggest_outfit(item_type: str, item_color: str, skin_tone: str, undertone: str, occasion: str, gender: str) -> dict:
    prompt = _build_suggestion_prompt(item_type, item_color, skin_tone, undertone, occasion, gender)
    return await call_gemini(prompt)
