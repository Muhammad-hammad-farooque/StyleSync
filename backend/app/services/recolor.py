from io import BytesIO
from pathlib import Path
import re

from PIL import Image, ImageColor


def hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    hex_color = hex_color.lstrip("#")
    return tuple(int(hex_color[i : i + 2], 16) for i in (0, 2, 4))


def recolor_garment(
    image_path: str | Path,
    hex_color: str,
    output_path: str | Path | None = None,
) -> bytes:
    """Recolor a grayscale PNG with transparency to any hex color.

    Preserves alpha channel and uses the original luminance (shading)
    to modulate the new color so folds and highlights remain visible.

    Args:
        image_path: Path to the grayscale PNG.
        hex_color: Target color as hex string (e.g. '#1B2A4A').
        output_path: If set, saves the result to this path.

    Returns:
        PNG bytes of the recolored image.
    """
    img = Image.open(image_path).convert("RGBA")
    r, g, b, a = img.split()

    gray = img.convert("L")

    target_rgb = hex_to_rgb(hex_color)
    gray_data = gray.getdata()
    w, h = img.size

    recolored = Image.new("RGBA", (w, h))
    out_pixels = []
    for g_val in gray_data:
        factor = g_val / 255.0
        nr = int(target_rgb[0] * factor)
        ng = int(target_rgb[1] * factor)
        nb = int(target_rgb[2] * factor)
        out_pixels.append((min(nr, 255), min(ng, 255), min(nb, 255), 255))

    recolored.putdata(out_pixels)
    recolored.putalpha(a)

    if output_path:
        recolored.save(output_path, "PNG")

    buf = BytesIO()
    recolored.save(buf, "PNG")
    return buf.getvalue()


def recolor_garment_bytes(
    image_bytes: bytes,
    hex_color: str,
) -> bytes:
    """Same as recolor_garment but accepts raw PNG bytes."""
    img = Image.open(BytesIO(image_bytes)).convert("RGBA")
    r, g, b, a = img.split()

    gray = img.convert("L")
    target_rgb = hex_to_rgb(hex_color)
    gray_data = gray.getdata()
    w, h = img.size

    recolored = Image.new("RGBA", (w, h))
    out_pixels = []
    for g_val in gray_data:
        factor = g_val / 255.0
        nr = int(target_rgb[0] * factor)
        ng = int(target_rgb[1] * factor)
        nb = int(target_rgb[2] * factor)
        out_pixels.append((min(nr, 255), min(ng, 255), min(nb, 255), 255))

    recolored.putdata(out_pixels)
    recolored.putalpha(a)

    buf = BytesIO()
    recolored.save(buf, "PNG")
    return buf.getvalue()
