"""Turn raw Midjourney exports into diary sketches.

Many exports are photos of paper: a table, a wall, shadows or a hand around the drawing. This
script crops each one to the drawing and lifts its paper to white, so the page's `multiply` blend
lets the notebook paper show through (see src/components/Sketch.astro).

Usage: python3 scripts/prepare-sketches.py [source folder]   (default: assets/new-2)
Writes src/assets/sketches/<id>.png and prints each crop's aspect ratio for the Sketch `ratio` prop.
Needs Pillow and NumPy.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else "assets/new-2")
OUT = Path("src/assets/sketches")
MAX_SIDE = 1600

# Sketch id -> (words that start the export's file name, crop box as fractions x0, y0, x1, y1).
SKETCHES = {
    "s01-question": ("a_South_African_woman", (0.00, 0.00, 1.00, 1.00)),
    "s02-unpack": ("a_magnifying_glass_resting", (0.28, 0.34, 0.78, 0.76)),
    "s03-skyline": ("wide_panoramic_view", (0.00, 0.00, 1.00, 1.00)),
    "s04-collect": ("an_architects_process_diagram", (0.00, 0.00, 1.00, 1.00)),
    "s05-fingerprint": ("a_large_human_fingerprint", (0.25, 0.25, 0.70, 0.66)),
    "s06-harmonise": ("exploded_axonometric", (0.00, 0.00, 1.00, 1.00)),
    "s07-gates": ("a_narrow_footpath", (0.00, 0.10, 1.00, 0.95)),
    "s08-ledger": ("an_open_accounting_ledger", (0.10, 0.04, 0.95, 0.94)),
    "s09-review": ("two_people_seated", (0.21, 0.10, 0.87, 0.66)),
    "s10-graph": ("a_cork_pin_board", (0.12, 0.10, 0.88, 0.90)),
    "s11-lenses": ("a_sketchbook_study_page", (0.00, 0.00, 1.00, 1.00)),
    "s12-road": ("a_winding_country_road", (0.09, 0.14, 0.94, 0.90)),
}


def find(prefix: str) -> Path:
    hits = [p for p in SRC.glob("*.png") if p.name.split("_", 1)[-1].startswith(prefix)]
    if len(hits) != 1:
        raise SystemExit(f"Expected one export starting {prefix!r} in {SRC}, found {len(hits)}")
    return hits[0]


def whiten(img: Image.Image) -> Image.Image:
    """Divide by an estimate of the paper (lighting and tint), so paper becomes white and
    pencil, ink and wash keep their colour. The paper estimate ignores thin strokes (max filter)
    and is smoothed (blur), so shadows and uneven light go too."""
    small = img.resize((img.width // 4, img.height // 4), Image.LANCZOS)
    paper = small.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(18)).resize(img.size, Image.LANCZOS)
    a = np.asarray(img, dtype=np.float32)
    p = np.maximum(np.asarray(paper, dtype=np.float32), 1)
    # Do not let the paper estimate fall far below the overall paper tone: broad washes would vanish.
    tone = np.percentile(a.reshape(-1, 3), 85, axis=0)
    p = np.maximum(p, tone * 0.82)
    out = np.clip(a / p * 255 * 1.03, 0, 255)
    # Gentle curve: keep stroke darkness, clear the last of the paper grain to white.
    out = 255 * np.clip((out / 255 - 0.02) / 0.95, 0, 1) ** 1.15
    return Image.fromarray(out.astype(np.uint8))


OUT.mkdir(parents=True, exist_ok=True)
for sid, (prefix, (x0, y0, x1, y1)) in SKETCHES.items():
    img = Image.open(find(prefix)).convert("RGB")
    w, h = img.size
    img = img.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h)))
    img.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    img = whiten(img)
    img.save(OUT / f"{sid}.png", optimize=True)
    print(f"{sid}: {img.width} x {img.height}, ratio {img.width / img.height:.3f}")
