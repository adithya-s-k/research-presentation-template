#!/usr/bin/env python3
"""Render the social-preview card -> public/og.png (1200x630).

Reads presentation.config.json and the theme tokens, so the card matches the
title slide without maintaining a second copy of the design. Regenerate after
editing the config:

    npm run og            # or: python3 scripts/make_og.py

Requires Pillow (`pip install pillow`).
"""

import json
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og.png"
W, H = 1200, 630

CONFIG = json.loads((ROOT / "presentation.config.json").read_text())
THEME_NAME = CONFIG.get("theme", "forge")
MODE = CONFIG.get("defaultMode", "dark")

# macOS system fonts; the fallback keeps this working on Linux CI.
SANS = "/System/Library/Fonts/SFNS.ttf"
MONO = "/System/Library/Fonts/SFNSMono.ttf"
FALLBACKS = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]


def hex_to_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def palette() -> dict[str, tuple[int, int, int]]:
    """Pull the active theme's tokens straight out of src/themes/index.ts.

    Parsing TS from Python is not elegant, but it keeps ONE definition of the
    palette. If this ever breaks, the theme file changed shape — fix the regex
    rather than duplicating colours here.
    """
    src = (ROOT / "src" / "themes" / "index.ts").read_text()
    block = re.search(rf"\b{THEME_NAME}:\s*{{(.*?)\n  }},\n", src, re.S)
    if not block:
        raise SystemExit(f"theme '{THEME_NAME}' not found in src/themes/index.ts")
    mode_block = re.search(rf"\b{MODE}:\s*{{(.*?)}},", block.group(1), re.S)
    if not mode_block:
        raise SystemExit(f"mode '{MODE}' not found for theme '{THEME_NAME}'")
    found = dict(re.findall(r'(\w+):\s*"(#[0-9a-fA-F]{6})"', mode_block.group(1)))
    greys = (
        {"white": "#ffffff", "text": "#f8fafd", "textMuted": "#d0d8e6", "textDim": "#97a1b5"}
        if MODE == "dark"
        else {"white": "#0b1020", "text": "#161d2b", "textMuted": "#3d4657", "textDim": "#616c80"}
    )
    return {k: hex_to_rgb(v) for k, v in {**greys, **found}.items()}


P = palette()


def font(path: str, size: int, weight: str | None = None) -> ImageFont.FreeTypeFont:
    for candidate in (path, *FALLBACKS):
        try:
            f = ImageFont.truetype(candidate, size)
        except OSError:
            continue
        if weight:
            try:
                f.set_variation_by_name(weight)
            except Exception:
                pass  # static build of the font — default weight is fine
        return f
    raise SystemExit("no usable font found — install DejaVu or pass your own path")


def text_width(draw, s, f, tracking=0.0):
    if not s:
        return 0.0
    return sum(draw.textlength(ch, font=f) + tracking for ch in s) - tracking


def draw_tracked(draw, xy, s, f, fill, tracking=0.0):
    """PIL has no letter-spacing, so step through the string a glyph at a time."""
    x, y = xy
    for ch in s:
        draw.text((x, y), ch, font=f, fill=fill)
        x += draw.textlength(ch, font=f) + tracking
    return x


def draw_runs(draw, y, runs, tracking=0.0):
    total = sum(text_width(draw, s, f, tracking) for s, f, _ in runs)
    x = (W - total) / 2
    for s, f, color in runs:
        x = draw_tracked(draw, (x, y), s, f, color, tracking)


def tile_field(img):
    """Faint 'structure' tiles, scaled from the 1280x720 stage."""
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    sx, sy = W / 1280, H / 720
    for r in range(11):
        for c in range(22):
            x, y = (40 + c * 56) * sx, (30 + r * 62) * sy
            w, h = 38 * sx, 30 * sy
            d.rounded_rectangle([x, y, x + w, y + h], radius=5, outline=P["border"] + (150,), width=1)
            d.rounded_rectangle([x, y, x + w, y + 5 * sy], radius=3, fill=P["accent"] + (110,))
    img.alpha_composite(layer)


def scrim(img):
    """Radial vignette over the tiles so the centre stays legible."""
    import numpy as np

    ys, xs = np.mgrid[0:H, 0:W]
    t = np.sqrt(((xs - W / 2) / (W * 0.5)) ** 2 + ((ys - H / 2) / (H * 0.5)) ** 2)
    ramp = np.clip((t - 0.30) / 0.48, 0.0, 1.0)
    alpha = (0.50 + 0.44 * ramp) * 255
    dark = Image.new("RGBA", (W, H), P["bg"] + (0,))
    dark.putalpha(Image.fromarray(alpha.astype("uint8"), "L"))
    img.alpha_composite(dark)


def glow(img, draw_fn, radius=18, passes=2):
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw_fn(ImageDraw.Draw(layer))
    blurred = layer.filter(ImageFilter.GaussianBlur(radius))
    for _ in range(passes):
        img.alpha_composite(blurred)


def main():
    title = CONFIG["title"]
    accent_part = CONFIG.get("titleAccent") or ""
    head = title[: -len(accent_part)] if accent_part and title.endswith(accent_part) else title

    img = Image.new("RGBA", (W, H), P["bg"] + (255,))
    tile_field(img)
    scrim(img)
    d = ImageDraw.Draw(img)

    f_eyebrow = font(MONO, 20, "Bold")
    f_title = font(SANS, 92, "Heavy")
    f_sub = font(SANS, 32, "Medium")
    f_by = font(MONO, 23, "Regular")

    if CONFIG.get("venue"):
        eyebrow = CONFIG["venue"].upper()
        w = text_width(d, eyebrow, f_eyebrow, 6)
        draw_tracked(d, ((W - w) / 2, 118), eyebrow, f_eyebrow, P["accent"], 6)

    runs = [(head, f_title, P["white"])]
    if accent_part:
        runs.append((accent_part, f_title, P["accent2"]))
        glow(img, lambda dd: draw_runs(dd, 186, [(head, f_title, (0, 0, 0, 0)), (accent_part, f_title, P["accent2"])], -2))
        d = ImageDraw.Draw(img)
    draw_runs(d, 186, runs, -2)

    sub = CONFIG.get("subtitle", "")
    if sub:
        draw_runs(d, 330, [(sub, f_sub, P["textMuted"])])

    byline = "  ·  ".join(filter(None, [", ".join(CONFIG["authors"]), CONFIG.get("handle", "")]))
    w = text_width(d, byline, f_by, 1)
    draw_tracked(d, ((W - w) / 2, 452), byline, f_by, P["textDim"], 1)

    d.rectangle([W / 2 - 150, 512, W / 2 + 150, 514], fill=P["accent2"] + (90,))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)}  ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
