"""Seed the database with avatar base data, color palettes, and catalog items."""
import json
from app.database import SessionLocal, engine, Base
from app.models.catalog import Category, Clothes, ColorPalette

Base.metadata.create_all(bind=engine)
db = SessionLocal()

CATEGORIES = [
    {"name": "top", "gender": "men", "style": "formal"},
    {"name": "top", "gender": "men", "style": "casual"},
    {"name": "top", "gender": "men", "style": "traditional"},
    {"name": "bottom", "gender": "men", "style": "formal"},
    {"name": "bottom", "gender": "men", "style": "casual"},
    {"name": "bottom", "gender": "men", "style": "traditional"},
    {"name": "shoes", "gender": "men", "style": "formal"},
    {"name": "shoes", "gender": "men", "style": "casual"},
    {"name": "shoes", "gender": "men", "style": "traditional"},
    {"name": "accessory", "gender": "men", "style": "formal"},
    {"name": "accessory", "gender": "men", "style": "casual"},
    {"name": "top", "gender": "women", "style": "formal"},
    {"name": "top", "gender": "women", "style": "casual"},
    {"name": "top", "gender": "women", "style": "traditional"},
    {"name": "bottom", "gender": "women", "style": "formal"},
    {"name": "bottom", "gender": "women", "style": "casual"},
    {"name": "bottom", "gender": "women", "style": "traditional"},
    {"name": "shoes", "gender": "women", "style": "formal"},
    {"name": "shoes", "gender": "women", "style": "casual"},
    {"name": "shoes", "gender": "women", "style": "traditional"},
    {"name": "accessory", "gender": "women", "style": "formal"},
    {"name": "accessory", "gender": "women", "style": "casual"},
    {"name": "accessory", "gender": "women", "style": "traditional"},
]

COLOR_PALETTES = [
    {"skin_tone": "fair", "undertone": "warm", "best_colors": json.dumps(["#FF7F50", "#FF6F61", "#FFD700", "#FFF5EE", "#C19A6B"]), "avoid_colors": json.dumps(["#8B0000", "#4B0082"]), "description": "Peach, coral, and gold tones complement fair warm skin beautifully."},
    {"skin_tone": "fair", "undertone": "cool", "best_colors": json.dumps(["#B57EDC", "#FFC0CB", "#000080", "#C0C0C0", "#B0C4DE"]), "avoid_colors": json.dumps(["#FF4500", "#FFD700"]), "description": "Lavender, pink, and navy tones are perfect for fair cool skin."},
    {"skin_tone": "wheatish", "undertone": "warm", "best_colors": json.dumps(["#E1AD01", "#808000", "#8B4513", "#800020", "#C19A6B"]), "avoid_colors": json.dumps(["#FF69B4", "#00CED1"]), "description": "Mustard, olive, and burgundy tones enhance wheatish warm skin."},
    {"skin_tone": "wheatish", "undertone": "cool", "best_colors": json.dumps(["#008080", "#4169E1", "#4B0082", "#50C878"]), "avoid_colors": json.dumps(["#FF6347", "#FFD700"]), "description": "Teal, royal blue, and emerald tones suit wheatish cool skin."},
    {"skin_tone": "brown", "undertone": "warm", "best_colors": json.dumps(["#FFA500", "#FFFF00", "#FFFFFF", "#FFD700", "#FF0000"]), "avoid_colors": json.dumps(["#ADD8E6", "#98FB98"]), "description": "Orange, yellow, and white tones pop beautifully on brown warm skin."},
    {"skin_tone": "brown", "undertone": "cool", "best_colors": json.dumps(["#0047AB", "#800080", "#FF00FF", "#40E0D0"]), "avoid_colors": json.dumps(["#FFA500", "#FFFF00"]), "description": "Cobalt blue, purple, and turquoise complement brown cool skin."},
    {"skin_tone": "dark", "undertone": "warm", "best_colors": json.dumps(["#FFA500", "#FF007F", "#FFFF00", "#FFFFFF"]), "avoid_colors": json.dumps(["#808080", "#A0522D"]), "description": "Bright orange, hot pink, and yellow stand out on dark warm skin."},
    {"skin_tone": "dark", "undertone": "cool", "best_colors": json.dumps(["#0066FF", "#00FF00", "#FF00FF", "#BF00FF"]), "avoid_colors": json.dumps(["#FFD700", "#FF8C00"]), "description": "Electric blue, lime, and fuchsia electrify dark cool skin."},
]

MEN_CLOTHES = [
    # Formal Tops
    {"category_id": 1, "gender": "men", "type": "Formal Shirt", "color_name": "Navy Blue", "hex_code": "#1B2A4A", "image_url": "/assets/clothes/men/formalshirt_navy.png", "style": "formal"},
    {"category_id": 1, "gender": "men", "type": "Formal Shirt", "color_name": "White", "hex_code": "#FFFFFF", "image_url": "/assets/clothes/men/formalshirt_white.png", "style": "formal"},
    {"category_id": 1, "gender": "men", "type": "Formal Shirt", "color_name": "Light Blue", "hex_code": "#ADD8E6", "image_url": "/assets/clothes/men/formalshirt_lightblue.png", "style": "formal"},
    {"category_id": 1, "gender": "men", "type": "Formal Shirt", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/formalshirt_black.png", "style": "formal"},
    {"category_id": 1, "gender": "men", "type": "Formal Shirt", "color_name": "Grey", "hex_code": "#808080", "image_url": "/assets/clothes/men/formalshirt_grey.png", "style": "formal"},
    # Casual Tops
    {"category_id": 2, "gender": "men", "type": "T-Shirt", "color_name": "White", "hex_code": "#FFFFFF", "image_url": "/assets/clothes/men/tshirt_white.png", "style": "casual"},
    {"category_id": 2, "gender": "men", "type": "T-Shirt", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/tshirt_black.png", "style": "casual"},
    {"category_id": 2, "gender": "men", "type": "T-Shirt", "color_name": "Navy Blue", "hex_code": "#1B2A4A", "image_url": "/assets/clothes/men/tshirt_navy.png", "style": "casual"},
    {"category_id": 2, "gender": "men", "type": "T-Shirt", "color_name": "Olive Green", "hex_code": "#556B2F", "image_url": "/assets/clothes/men/tshirt_olive.png", "style": "casual"},
    {"category_id": 2, "gender": "men", "type": "T-Shirt", "color_name": "Burgundy", "hex_code": "#800020", "image_url": "/assets/clothes/men/tshirt_burgundy.png", "style": "casual"},
    # Traditional Tops
    {"category_id": 3, "gender": "men", "type": "Kurta", "color_name": "White", "hex_code": "#FFFFFF", "image_url": "/assets/clothes/men/kurta_white.png", "style": "traditional"},
    {"category_id": 3, "gender": "men", "type": "Kurta", "color_name": "Navy Blue", "hex_code": "#1B2A4A", "image_url": "/assets/clothes/men/kurta_navy.png", "style": "traditional"},
    {"category_id": 3, "gender": "men", "type": "Kurta", "color_name": "Beige", "hex_code": "#F5F5DC", "image_url": "/assets/clothes/men/kurta_beige.png", "style": "traditional"},
    {"category_id": 3, "gender": "men", "type": "Shalwar Kameez", "color_name": "Grey", "hex_code": "#808080", "image_url": "/assets/clothes/men/shalwarkameez_grey.png", "style": "traditional"},
    {"category_id": 3, "gender": "men", "type": "Sherwani", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/sherwani_black.png", "style": "traditional"},
    # Formal Bottoms
    {"category_id": 4, "gender": "men", "type": "Formal Pant", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/formalpant_black.png", "style": "formal"},
    {"category_id": 4, "gender": "men", "type": "Formal Pant", "color_name": "Light Grey", "hex_code": "#D3D3D3", "image_url": "/assets/clothes/men/formalpant_grey.png", "style": "formal"},
    {"category_id": 4, "gender": "men", "type": "Formal Pant", "color_name": "Navy Blue", "hex_code": "#1B2A4A", "image_url": "/assets/clothes/men/formalpant_navy.png", "style": "formal"},
    # Casual Bottoms
    {"category_id": 5, "gender": "men", "type": "Jeans", "color_name": "Blue", "hex_code": "#4169E1", "image_url": "/assets/clothes/men/jeans_blue.png", "style": "casual"},
    {"category_id": 5, "gender": "men", "type": "Jeans", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/jeans_black.png", "style": "casual"},
    {"category_id": 5, "gender": "men", "type": "Jeans", "color_name": "Light Blue", "hex_code": "#87CEEB", "image_url": "/assets/clothes/men/jeans_lightblue.png", "style": "casual"},
    # Traditional Bottoms
    {"category_id": 6, "gender": "men", "type": "Shalwar", "color_name": "White", "hex_code": "#FFFFFF", "image_url": "/assets/clothes/men/shalwar_white.png", "style": "traditional"},
    {"category_id": 6, "gender": "men", "type": "Shalwar", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/shalwar_black.png", "style": "traditional"},
    {"category_id": 6, "gender": "men", "type": "Shalwar", "color_name": "Grey", "hex_code": "#808080", "image_url": "/assets/clothes/men/shalwar_grey.png", "style": "traditional"},
    # Formal Shoes
    {"category_id": 7, "gender": "men", "type": "Oxford Shoes", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/oxford_black.png", "style": "formal"},
    {"category_id": 7, "gender": "men", "type": "Oxford Shoes", "color_name": "Brown", "hex_code": "#8B4513", "image_url": "/assets/clothes/men/oxford_brown.png", "style": "formal"},
    {"category_id": 7, "gender": "men", "type": "Loafers", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/loafers_black.png", "style": "formal"},
    # Casual Shoes
    {"category_id": 8, "gender": "men", "type": "Sneakers", "color_name": "White", "hex_code": "#FFFFFF", "image_url": "/assets/clothes/men/sneakers_white.png", "style": "casual"},
    {"category_id": 8, "gender": "men", "type": "Sneakers", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/sneakers_black.png", "style": "casual"},
    {"category_id": 8, "gender": "men", "type": "Sneakers", "color_name": "Navy", "hex_code": "#1B2A4A", "image_url": "/assets/clothes/men/sneakers_navy.png", "style": "casual"},
    # Traditional Shoes
    {"category_id": 9, "gender": "men", "type": "Khussa", "color_name": "Brown", "hex_code": "#8B4513", "image_url": "/assets/clothes/men/khussa_brown.png", "style": "traditional"},
    {"category_id": 9, "gender": "men", "type": "Khussa", "color_name": "Gold", "hex_code": "#FFD700", "image_url": "/assets/clothes/men/khussa_gold.png", "style": "traditional"},
    # Accessories
    {"category_id": 10, "gender": "men", "type": "Belt", "color_name": "Brown", "hex_code": "#8B4513", "image_url": "/assets/clothes/men/belt_brown.png", "style": "formal"},
    {"category_id": 10, "gender": "men", "type": "Belt", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/belt_black.png", "style": "formal"},
    {"category_id": 11, "gender": "men", "type": "Watch", "color_name": "Silver", "hex_code": "#C0C0C0", "image_url": "/assets/clothes/men/watch_silver.png", "style": "casual"},
    {"category_id": 11, "gender": "men", "type": "Watch", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/men/watch_black.png", "style": "casual"},
]

WOMEN_CLOTHES = [
    # Traditional Tops
    {"category_id": 14, "gender": "women", "type": "Kameez", "color_name": "Red", "hex_code": "#FF0000", "image_url": "/assets/clothes/women/kameez_red.png", "style": "traditional"},
    {"category_id": 14, "gender": "women", "type": "Kameez", "color_name": "Blue", "hex_code": "#4169E1", "image_url": "/assets/clothes/women/kameez_blue.png", "style": "traditional"},
    {"category_id": 14, "gender": "women", "type": "Kameez", "color_name": "Green", "hex_code": "#228B22", "image_url": "/assets/clothes/women/kameez_green.png", "style": "traditional"},
    {"category_id": 14, "gender": "women", "type": "Kameez", "color_name": "Gold", "hex_code": "#FFD700", "image_url": "/assets/clothes/women/kameez_gold.png", "style": "traditional"},
    {"category_id": 14, "gender": "women", "type": "Kurti", "color_name": "Maroon", "hex_code": "#800020", "image_url": "/assets/clothes/women/kurti_maroon.png", "style": "traditional"},
    # Casual Tops
    {"category_id": 13, "gender": "women", "type": "Top", "color_name": "White", "hex_code": "#FFFFFF", "image_url": "/assets/clothes/women/top_white.png", "style": "casual"},
    {"category_id": 13, "gender": "women", "type": "Top", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/women/top_black.png", "style": "casual"},
    {"category_id": 13, "gender": "women", "type": "Blouse", "color_name": "Pink", "hex_code": "#FFC0CB", "image_url": "/assets/clothes/women/blouse_pink.png", "style": "casual"},
    {"category_id": 13, "gender": "women", "type": "Blouse", "color_name": "Teal", "hex_code": "#008080", "image_url": "/assets/clothes/women/blouse_teal.png", "style": "casual"},
    # Traditional Bottoms
    {"category_id": 17, "gender": "women", "type": "Shalwar", "color_name": "White", "hex_code": "#FFFFFF", "image_url": "/assets/clothes/women/shalwar_white.png", "style": "traditional"},
    {"category_id": 17, "gender": "women", "type": "Shalwar", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/women/shalwar_black.png", "style": "traditional"},
    {"category_id": 17, "gender": "women", "type": "Trouser", "color_name": "Grey", "hex_code": "#808080", "image_url": "/assets/clothes/women/trouser_grey.png", "style": "traditional"},
    # Casual Bottoms
    {"category_id": 16, "gender": "women", "type": "Jeans", "color_name": "Blue", "hex_code": "#4169E1", "image_url": "/assets/clothes/women/jeans_blue.png", "style": "casual"},
    {"category_id": 16, "gender": "women", "type": "Jeans", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/women/jeans_black.png", "style": "casual"},
    # Shoes
    {"category_id": 18, "gender": "women", "type": "Heels", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/women/heels_black.png", "style": "formal"},
    {"category_id": 18, "gender": "women", "type": "Heels", "color_name": "Gold", "hex_code": "#FFD700", "image_url": "/assets/clothes/women/heels_gold.png", "style": "formal"},
    {"category_id": 19, "gender": "women", "type": "Flats", "color_name": "White", "hex_code": "#FFFFFF", "image_url": "/assets/clothes/women/flats_white.png", "style": "casual"},
    {"category_id": 19, "gender": "women", "type": "Flats", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/women/flats_black.png", "style": "casual"},
    {"category_id": 20, "gender": "women", "type": "Khussa", "color_name": "Brown", "hex_code": "#8B4513", "image_url": "/assets/clothes/women/khussa_brown.png", "style": "traditional"},
    # Accessories
    {"category_id": 21, "gender": "women", "type": "Earrings", "color_name": "Gold", "hex_code": "#FFD700", "image_url": "/assets/clothes/women/earrings_gold.png", "style": "formal"},
    {"category_id": 21, "gender": "women", "type": "Earrings", "color_name": "Silver", "hex_code": "#C0C0C0", "image_url": "/assets/clothes/women/earrings_silver.png", "style": "formal"},
    {"category_id": 22, "gender": "women", "type": "Bag", "color_name": "Black", "hex_code": "#000000", "image_url": "/assets/clothes/women/bag_black.png", "style": "casual"},
    {"category_id": 23, "gender": "women", "type": "Dupatta", "color_name": "Red", "hex_code": "#FF0000", "image_url": "/assets/clothes/women/dupatta_red.png", "style": "traditional"},
    {"category_id": 23, "gender": "women", "type": "Dupatta", "color_name": "Gold", "hex_code": "#FFD700", "image_url": "/assets/clothes/women/dupatta_gold.png", "style": "traditional"},
]


def seed():
    if db.query(Category).count() > 0:
        print("Database already seeded. Skipping.")
        return

    for c in CATEGORIES:
        db.add(Category(**c))
    db.commit()

    for p in COLOR_PALETTES:
        db.add(ColorPalette(**p))
    db.commit()

    for c in MEN_CLOTHES:
        db.add(Clothes(**c))
    for c in WOMEN_CLOTHES:
        db.add(Clothes(**c))
    db.commit()

    print(f"Seeded: {len(CATEGORIES)} categories, {len(COLOR_PALETTES)} palettes, {len(MEN_CLOTHES) + len(WOMEN_CLOTHES)} clothing items")


if __name__ == "__main__":
    seed()
    db.close()
