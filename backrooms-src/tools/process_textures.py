"""Process the generated Backrooms art into the shipped texture sets.

The source swatches (wallpaper, carpet, ceiling, hero) were produced with the
image generator and are intentionally not stored in this repository. Put them
next to this script in a `source/` folder and run:

    python3 tools/process_textures.py

Outputs:
    public/textures/wallpaper.jpg   high-passed sprig wallpaper, pale straw palette
    public/textures/carpet.jpg      golden loop carpet, mottled ochre palette
    public/textures/ceiling.jpg     stained acoustic tile swatch (2x2 atlas in JS)
    public/card.jpg                 hub card / boot backdrop / og:image

Requires Pillow + numpy. The game falls back to its procedural textures if any
of these files are missing.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(__file__).resolve().parent / "source"
TEX_OUT = ROOT / "public" / "textures"


def load_rgb(path):
    return np.asarray(Image.open(path).convert("RGB")).astype(np.float32) / 255.0


def save_rgb(arr, path, quality=88):
    path.parent.mkdir(parents=True, exist_ok=True)
    image = Image.fromarray((np.clip(arr, 0, 1) * 255 + 0.5).astype(np.uint8))
    image.save(path, quality=quality, optimize=True, progressive=True)


def detail_map(arr, radius, sigma=0.18):
    """Remove lighting gradients with a high-pass, then normalise contrast."""
    lum = arr[..., 0] * 0.2126 + arr[..., 1] * 0.7152 + arr[..., 2] * 0.0722
    grey = Image.fromarray((np.clip(lum, 0, 1) * 255).astype(np.uint8))
    blur = np.asarray(grey.filter(ImageFilter.GaussianBlur(radius))).astype(np.float32) / 255.0
    rel = (lum - blur) / (blur + 0.08)
    z = rel / (rel.std() + 1e-6)
    return np.clip(0.5 + z * sigma, 0, 1)


def colorize(detail, dark, light):
    dark = np.array(dark, np.float32)
    light = np.array(light, np.float32)
    return dark[None, None, :] + (light - dark)[None, None, :] * detail[..., None]


def process_swatches():
    # Wallpaper: pale straw paper with olive-ochre sprigs, faint paper mottling.
    wall = load_rgb(SRC / "gen_wall.jpg")
    d = detail_map(wall, 44, sigma=0.215)
    w = colorize(d, dark=(0.61, 0.605, 0.40), light=(0.85, 0.84, 0.635))
    rng = np.random.default_rng(7)
    noise = rng.normal(0, 1, (64, 64)).astype(np.float32)
    noise = (noise - noise.min()) / (noise.max() - noise.min())
    noise = np.asarray(Image.fromarray((noise * 255).astype(np.uint8)).resize((1024, 1024), Image.BICUBIC)).astype(np.float32) / 255.0
    w *= (0.975 + 0.05 * noise)[..., None]
    save_rgb(w, TEX_OUT / "wallpaper.jpg", 90)

    # Carpet: tight golden-tan loop pile with soft damp mottling.
    carpet = load_rgb(SRC / "gen_carpet.jpg")
    d = detail_map(carpet, 26, sigma=0.23)
    c = colorize(d, dark=(0.455, 0.385, 0.215), light=(0.735, 0.625, 0.375))
    save_rgb(c, TEX_OUT / "carpet.jpg", 88)

    # Ceiling: warm cream mineral-fibre panel with hairline cracks and stains.
    ceiling = load_rgb(SRC / "gen_ceil.jpg")
    d = detail_map(ceiling, 80, sigma=0.26)
    cc = colorize(d, dark=(0.635, 0.595, 0.445), light=(0.845, 0.815, 0.665))
    save_rgb(cc, TEX_OUT / "ceiling.jpg", 88)


def process_hero():
    hero = Image.open(SRC / "gen_hero.jpg").convert("RGB")
    w, h = hero.size
    crop = hero.crop((int(w * 0.006), int(h * 0.008), int(w * 0.994), int(h * 0.992)))
    crop = crop.resize((1280, round(1280 * crop.size[1] / crop.size[0])), Image.LANCZOS)
    crop.save(ROOT / "public" / "card.jpg", quality=86, optimize=True, progressive=True)


if __name__ == "__main__":
    process_swatches()
    process_hero()
    print("Wrote public/textures/*.jpg and public/card.jpg")
