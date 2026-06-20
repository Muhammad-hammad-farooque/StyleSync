import uuid
from sqlalchemy import Column, Integer, String, Float, Text, DateTime, ForeignKey, func
from sqlalchemy.dialects.postgresql import ARRAY
from app.database import Base


class Outfit(Base):
    __tablename__ = "outfits"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String(100))
    top_id = Column(Integer, ForeignKey("clothes.id"))
    bottom_id = Column(Integer, ForeignKey("clothes.id"))
    shoes_id = Column(Integer, ForeignKey("clothes.id"))
    accessory_ids = Column(ARRAY(Integer), default=[])
    ai_rating = Column(Float)
    ai_feedback = Column(Text)
    occasion = Column(String(50))
    share_token = Column(String(100), unique=True, default=lambda: str(uuid.uuid4()))
    created_at = Column(DateTime, server_default=func.now())


class Opinion(Base):
    __tablename__ = "opinions"

    id = Column(Integer, primary_key=True, index=True)
    outfit_id = Column(Integer, ForeignKey("outfits.id"))
    vote = Column(String(10))
    comment = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
