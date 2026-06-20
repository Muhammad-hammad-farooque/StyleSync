from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.schemas.user import UserProfile, UserResponse
from app.services.auth_service import decode_token

router = APIRouter(prefix="/user", tags=["user"])


def _get_current_user(authorization: str = "", db: Session = Depends(get_db)) -> User:
    payload = decode_token(authorization.removeprefix("Bearer "))
    if payload is None:
        raise HTTPException(status_code=401, detail="Unauthorized")
    user = db.query(User).filter(User.id == int(payload["sub"])).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@router.get("/profile", response_model=UserResponse)
def get_profile(user: User = Depends(_get_current_user)):
    return user


@router.put("/profile", response_model=UserResponse)
def update_profile(body: UserProfile, user: User = Depends(_get_current_user), db: Session = Depends(get_db)):
    if body.gender is not None:
        user.gender = body.gender
    if body.skin_tone is not None:
        user.skin_tone = body.skin_tone
    if body.undertone is not None:
        user.undertone = body.undertone
    if body.body_type is not None:
        user.body_type = body.body_type
    db.commit()
    db.refresh(user)
    return user
