from pydantic import BaseModel
from typing import Optional


class CategoryResponse(BaseModel):
    id: int
    name: str
    gender: str
    style: str

    model_config = {"from_attributes": True}


class ClothesResponse(BaseModel):
    id: int
    category_id: int
    gender: str
    type: str
    color_name: str
    hex_code: str
    image_url: str
    style: str
    season: str

    model_config = {"from_attributes": True}


class CatalogFilterParams(BaseModel):
    gender: Optional[str] = None
    style: Optional[str] = None
    category: Optional[str] = None
    color: Optional[str] = None


class ColorPaletteResponse(BaseModel):
    skin_tone: str
    undertone: str
    best_colors: list[str]
    avoid_colors: list[str]
    description: str

    model_config = {"from_attributes": True}
