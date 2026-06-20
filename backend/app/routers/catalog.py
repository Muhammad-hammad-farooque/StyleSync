from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional

from app.database import get_db
from app.models.catalog import Category, Clothes, ColorPalette
from app.schemas.catalog import CategoryResponse, ClothesResponse, ColorPaletteResponse
import json

router = APIRouter(prefix="/catalog", tags=["catalog"])


@router.get("", response_model=list[ClothesResponse])
def get_catalog(
    gender: Optional[str] = Query(None),
    style: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    q = db.query(Clothes).filter(Clothes.active == True)
    if gender:
        q = q.filter(Clothes.gender == gender)
    if style:
        q = q.filter(Clothes.style == style)
    if category:
        q = q.join(Category).filter(Category.name == category)
    return q.all()


@router.get("/men", response_model=list[ClothesResponse])
def get_men_catalog(db: Session = Depends(get_db)):
    return db.query(Clothes).filter(Clothes.gender == "men", Clothes.active == True).all()


@router.get("/women", response_model=list[ClothesResponse])
def get_women_catalog(db: Session = Depends(get_db)):
    return db.query(Clothes).filter(Clothes.gender == "women", Clothes.active == True).all()


@router.get("/categories", response_model=list[CategoryResponse])
def get_categories(db: Session = Depends(get_db)):
    return db.query(Category).all()


@router.get("/{item_id}", response_model=ClothesResponse)
def get_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(Clothes).filter(Clothes.id == item_id).first()
    if not item:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Item not found")
    return item


@router.get("/palette/{skin_tone}/{undertone}", response_model=ColorPaletteResponse)
def get_palette(skin_tone: str, undertone: str, db: Session = Depends(get_db)):
    palette = db.query(ColorPalette).filter(
        ColorPalette.skin_tone == skin_tone,
        ColorPalette.undertone == undertone,
    ).first()

    if not palette:
        from app.services.ai_engine import get_palette as fallback_palette
        p = fallback_palette(skin_tone, undertone)
        return ColorPaletteResponse(
            skin_tone=skin_tone,
            undertone=undertone,
            best_colors=p["best"],
            avoid_colors=p["avoid"],
            description="",
        )
    return ColorPaletteResponse(
        skin_tone=palette.skin_tone,
        undertone=palette.undertone,
        best_colors=json.loads(palette.best_colors) if palette.best_colors else [],
        avoid_colors=json.loads(palette.avoid_colors) if palette.avoid_colors else [],
        description=palette.description or "",
    )
