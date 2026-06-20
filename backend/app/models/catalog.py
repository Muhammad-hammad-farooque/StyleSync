from sqlalchemy import Column, Integer, String, Boolean, Text, ForeignKey
from app.database import Base


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50))
    gender = Column(String(10))
    style = Column(String(20))


class Clothes(Base):
    __tablename__ = "clothes"

    id = Column(Integer, primary_key=True, index=True)
    category_id = Column(Integer, ForeignKey("categories.id"))
    gender = Column(String(10))
    type = Column(String(50))
    color_name = Column(String(50))
    hex_code = Column(String(7))
    image_url = Column(Text)
    style = Column(String(20))
    season = Column(String(20), default="all")
    active = Column(Boolean, default=True)


class ColorPalette(Base):
    __tablename__ = "color_palettes"

    id = Column(Integer, primary_key=True, index=True)
    skin_tone = Column(String(20))
    undertone = Column(String(10))
    best_colors = Column(Text)
    avoid_colors = Column(Text)
    description = Column(Text)
