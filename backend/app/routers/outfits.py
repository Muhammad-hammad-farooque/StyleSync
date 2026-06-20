from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.outfit import Outfit, Opinion
from app.schemas.outfit import OutfitCreate, OutfitResponse, OpinionCreate, OpinionResponse

router = APIRouter(prefix="/outfits", tags=["outfits"])


def _get_user_id(Authorization: str = "") -> int:
    return 1


@router.post("", response_model=OutfitResponse)
def save_outfit(body: OutfitCreate, db: Session = Depends(get_db)):
    user_id = _get_user_id()
    outfit = Outfit(
        user_id=user_id,
        name=body.name,
        top_id=body.top_id,
        bottom_id=body.bottom_id,
        shoes_id=body.shoes_id,
        accessory_ids=body.accessory_ids,
        occasion=body.occasion,
    )
    db.add(outfit)
    db.commit()
    db.refresh(outfit)
    return outfit


@router.get("", response_model=list[OutfitResponse])
def list_outfits(db: Session = Depends(get_db)):
    user_id = _get_user_id()
    return db.query(Outfit).filter(Outfit.user_id == user_id).order_by(Outfit.created_at.desc()).all()


@router.get("/{outfit_id}", response_model=OutfitResponse)
def get_outfit(outfit_id: int, db: Session = Depends(get_db)):
    outfit = db.query(Outfit).filter(Outfit.id == outfit_id).first()
    if not outfit:
        raise HTTPException(status_code=404, detail="Outfit not found")
    return outfit


@router.delete("/{outfit_id}")
def delete_outfit(outfit_id: int, db: Session = Depends(get_db)):
    user_id = _get_user_id()
    outfit = db.query(Outfit).filter(Outfit.id == outfit_id, Outfit.user_id == user_id).first()
    if not outfit:
        raise HTTPException(status_code=404, detail="Outfit not found")
    db.delete(outfit)
    db.commit()
    return {"message": "Outfit deleted"}


@router.post("/{outfit_id}/share")
def share_outfit(outfit_id: int, db: Session = Depends(get_db)):
    outfit = db.query(Outfit).filter(Outfit.id == outfit_id).first()
    if not outfit:
        raise HTTPException(status_code=404, detail="Outfit not found")
    return {"share_url": f"http://localhost:8000/share/{outfit.share_token}"}


@router.get("/share/{token}", response_model=OutfitResponse)
def view_shared(token: str, db: Session = Depends(get_db)):
    outfit = db.query(Outfit).filter(Outfit.share_token == token).first()
    if not outfit:
        raise HTTPException(status_code=404, detail="Outfit not found")
    return outfit


@router.post("/share/{token}/opinion", response_model=OpinionResponse)
def submit_opinion(token: str, body: OpinionCreate, db: Session = Depends(get_db)):
    outfit = db.query(Outfit).filter(Outfit.share_token == token).first()
    if not outfit:
        raise HTTPException(status_code=404, detail="Outfit not found")
    opinion = Opinion(outfit_id=outfit.id, vote=body.vote, comment=body.comment)
    db.add(opinion)
    db.commit()
    db.refresh(opinion)
    return opinion


@router.get("/share/{token}/opinions", response_model=list[OpinionResponse])
def list_opinions(token: str, db: Session = Depends(get_db)):
    outfit = db.query(Outfit).filter(Outfit.share_token == token).first()
    if not outfit:
        raise HTTPException(status_code=404, detail="Outfit not found")
    return db.query(Opinion).filter(Opinion.outfit_id == outfit.id).all()
