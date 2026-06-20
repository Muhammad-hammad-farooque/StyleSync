from pydantic import BaseModel
from typing import Optional


class OutfitCreate(BaseModel):
    name: Optional[str] = None
    top_id: int
    bottom_id: Optional[int] = None
    shoes_id: Optional[int] = None
    accessory_ids: list[int] = []
    occasion: Optional[str] = None


class OutfitResponse(BaseModel):
    id: int
    user_id: int
    name: Optional[str]
    top_id: int
    bottom_id: Optional[int]
    shoes_id: Optional[int]
    accessory_ids: list[int]
    ai_rating: Optional[float]
    ai_feedback: Optional[str]
    occasion: Optional[str]
    share_token: str
    created_at: str

    model_config = {"from_attributes": True}


class AIOutfitRequest(BaseModel):
    item_id: int
    gender: str
    skin_tone: str
    undertone: str
    occasion: Optional[str] = "casual"


class AIRatingRequest(BaseModel):
    top_id: int
    bottom_id: Optional[int] = None
    shoes_id: Optional[int] = None
    accessory_ids: list[int] = []
    skin_tone: str
    undertone: str
    occasion: str = "casual"


class AIRatingResponse(BaseModel):
    rating: float
    feedback: str
    breakdown: dict


class OutfitSuggestionResponse(BaseModel):
    top: dict
    bottom: dict
    shoes: dict
    accessories: list[dict]
    rating: float
    tip: str


class OpinionCreate(BaseModel):
    vote: str
    comment: Optional[str] = None


class OpinionResponse(BaseModel):
    id: int
    outfit_id: int
    vote: str
    comment: Optional[str]
    created_at: str

    model_config = {"from_attributes": True}
