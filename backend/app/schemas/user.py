from pydantic import BaseModel, EmailStr
from typing import Optional


class UserRegister(BaseModel):
    email: Optional[str] = None
    password: Optional[str] = None
    gender: str
    skin_tone: str
    undertone: str
    body_type: str = "medium"


class UserLogin(BaseModel):
    email: str
    password: str


class UserProfile(BaseModel):
    gender: Optional[str] = None
    skin_tone: Optional[str] = None
    undertone: Optional[str] = None
    body_type: Optional[str] = None


class UserResponse(BaseModel):
    id: int
    email: Optional[str]
    gender: str
    skin_tone: str
    undertone: str
    body_type: str
    plan: str

    model_config = {"from_attributes": True}


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
