from sqlalchemy import Column, Integer, String, DateTime, func
from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=True)
    password_hash = Column(String(255), nullable=True)
    gender = Column(String(10))
    skin_tone = Column(String(20))
    undertone = Column(String(10))
    body_type = Column(String(20))
    plan = Column(String(20), default="free")
    created_at = Column(DateTime, server_default=func.now())
