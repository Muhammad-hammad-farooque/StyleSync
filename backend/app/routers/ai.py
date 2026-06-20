from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.catalog import Clothes
from app.schemas.outfit import AIRatingRequest, AIRatingResponse, AIOutfitRequest, OutfitSuggestionResponse
from app.services.ai_engine import rate_outfit, suggest_outfit

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/rate-outfit", response_model=AIRatingResponse)
async def rate(body: AIRatingRequest, db: Session = Depends(get_db)):
    top = db.query(Clothes).filter(Clothes.id == body.top_id).first()
    if not top:
        raise HTTPException(status_code=404, detail="Top item not found")

    bottom_hex = ""
    shoes_hex = ""
    if body.bottom_id:
        bottom = db.query(Clothes).filter(Clothes.id == body.bottom_id).first()
        if bottom:
            bottom_hex = bottom.hex_code
    if body.shoes_id:
        shoes = db.query(Clothes).filter(Clothes.id == body.shoes_id).first()
        if shoes:
            shoes_hex = shoes.hex_code

    result = await rate_outfit(
        top_hex=top.hex_code,
        bottom_hex=bottom_hex,
        shoes_hex=shoes_hex,
        skin_tone=body.skin_tone,
        undertone=body.undertone,
        occasion=body.occasion,
    )

    return AIRatingResponse(
        rating=result.get("rating", 7.0),
        feedback=result.get("feedback", ""),
        breakdown=result.get("breakdown", {}),
    )


@router.post("/suggest-outfit", response_model=OutfitSuggestionResponse)
async def suggest(body: AIOutfitRequest, db: Session = Depends(get_db)):
    item = db.query(Clothes).filter(Clothes.id == body.item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")

    result = await suggest_outfit(
        item_type=item.type,
        item_color=item.color_name,
        skin_tone=body.skin_tone,
        undertone=body.undertone,
        occasion=body.occasion or "casual",
        gender=body.gender,
    )

    return OutfitSuggestionResponse(
        top=result.get("top", {}),
        bottom=result.get("bottom", {}),
        shoes=result.get("shoes", {}),
        accessories=result.get("accessories", []),
        rating=result.get("rating", 7.0),
        tip=result.get("tip", ""),
    )


@router.post("/color-palette")
async def color_palette(skin_tone: str, undertone: str):
    from app.services.ai_engine import get_palette
    return get_palette(skin_tone, undertone)
