import re
from pathlib import Path


def recolor_svg(svg_path: str | Path, hex_color: str) -> str:
    """Replace all fill attributes in an SVG with the given hex color.

    Handles:
      - fill="#xxx" / fill='#xxx'
      - fill="none" / fill="currentColor" (skipped)
      - style="fill: #xxx; ..."
      - fill="var(--something)" (skipped)

    Args:
        svg_path: Path to the SVG shape file.
        hex_color: Target color as hex (e.g. '#FF0000').

    Returns:
        SVG markup string with fills replaced.
    """
    svg = Path(svg_path).read_text(encoding="utf-8")

    def replace_fill(match: re.Match) -> str:
        full = match.group(0)
        value = match.group(1)
        if value.lower() in ("none", "currentcolor") or value.startswith("var("):
            return full
        return f'fill="{hex_color}"'

    svg = re.sub(r'fill="([^"]*)"', replace_fill, svg)
    svg = re.sub(r"fill='([^']*)'", replace_fill, svg)

    def replace_style_fill(match: re.Match) -> str:
        full = match.group(0)
        value = match.group(1)
        if value.lower() in ("none", "currentcolor") or value.startswith("var("):
            return full
        return f"fill: {hex_color}"

    svg = re.sub(r"fill:\s*([^;\"']+)", replace_style_fill, svg)

    return svg


def recolor_svg_string(svg_string: str, hex_color: str) -> str:
    """Same as recolor_svg but accepts an SVG string directly."""
    def replace_fill(match: re.Match) -> str:
        full = match.group(0)
        value = match.group(1)
        if value.lower() in ("none", "currentcolor") or value.startswith("var("):
            return full
        return f'fill="{hex_color}"'

    svg = re.sub(r'fill="([^"]*)"', replace_fill, svg_string)
    svg = re.sub(r"fill='([^']*)'", replace_fill, svg)

    def replace_style_fill(match: re.Match) -> str:
        full = match.group(0)
        value = match.group(1)
        if value.lower() in ("none", "currentcolor") or value.startswith("var("):
            return full
        return f"fill: {hex_color}"

    svg = re.sub(r"fill:\s*([^;\"']+)", replace_style_fill, svg)
    return svg
