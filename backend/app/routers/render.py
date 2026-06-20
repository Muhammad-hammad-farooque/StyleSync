from pathlib import Path
from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import Response

from app.services.recolor import recolor_garment
from app.services.svg_recolor import recolor_svg

router = APIRouter(prefix="/render", tags=["render"])

ASSETS_DIR = Path(__file__).resolve().parent.parent.parent.parent / "assets"
SHAPES_DIR = ASSETS_DIR / "shapes"

GENDER_MAP = {
    "body": {"men": "male_base", "women": "female_base"},
}


def _resolve_shape(gender: str, category: str, type_name: str) -> Path | None:
    """Resolve a shape file path from gender/category/type.

    Priority: SVG > PNG in both gender-specific and unisex directories.
    """
    candidates = [
        SHAPES_DIR / gender / category / f"{type_name}.svg",
        SHAPES_DIR / gender / category / f"{type_name}.png",
        SHAPES_DIR / "unisex" / category / f"{type_name}.svg",
        SHAPES_DIR / "unisex" / category / f"{type_name}.png",
    ]
    for c in candidates:
        if c.exists():
            return c
    return None


@router.get("/garment/{gender}/{category}/{type_name}")
async def render_garment(
    gender: str,
    category: str,
    type_name: str,
    color: str = Query("#808080", description="Hex color to apply"),
):
    """Render a recolored garment PNG on the fly from a grayscale shape asset."""
    shape_path = _resolve_shape(gender, category, type_name)
    if not shape_path:
        raise HTTPException(status_code=404, detail=f"Shape not found for {gender}/{category}/{type_name}")

    if shape_path.suffix == ".svg":
        svg_content = recolor_svg(shape_path, color)
        return Response(content=svg_content, media_type="image/svg+xml")
    else:
        png_bytes = recolor_garment(shape_path, color)
        return Response(content=png_bytes, media_type="image/png")


@router.get("/body/{gender}")
async def render_body(
    gender: str,
    color: str = Query("#D4A574", description="Skin tone hex color"),
):
    """Render the base body avatar with a given skin tone."""
    shape_path = _resolve_shape("body", "base", GENDER_MAP["body"].get(gender, "male_base"))
    if not shape_path:
        raise HTTPException(status_code=404, detail=f"Body shape not found for {gender}")

    if shape_path.suffix == ".svg":
        svg_content = recolor_svg(shape_path, color)
        return Response(content=svg_content, media_type="image/svg+xml")
    else:
        png_bytes = recolor_garment(shape_path, color)
        return Response(content=png_bytes, media_type="image/png")


@router.get("/shape-info")
async def list_shapes():
    """List all available shape assets."""
    if not SHAPES_DIR.exists():
        return {"shapes": []}

    shapes = []
    for p in SHAPES_DIR.rglob("*"):
        if p.suffix in (".svg", ".png") and p.is_file():
            rel = p.relative_to(SHAPES_DIR)
            parts = rel.parts
            shapes.append({
                "path": str(rel.as_posix()),
                "gender": parts[0] if len(parts) > 1 else "unknown",
                "category": parts[1] if len(parts) > 2 else "",
                "name": p.stem,
                "type": p.suffix[1:],
            })
    return {"shapes": shapes}
