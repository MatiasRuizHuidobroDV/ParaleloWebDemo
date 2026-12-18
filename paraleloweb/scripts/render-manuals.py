# Renders the branding manuals (PDF) to PNG pages, for make-branding.js.
# Usage: python scripts/render-manuals.py <out-dir>   (requires `pip install pymupdf`)
import sys
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent / 'public' / 'portfolio'
MANUALS = {
    'boxter': ROOT / 'BOXTER' / 'Identidad Visual Boxter (1).pdf',
    'modo-zen': ROOT / 'MODO ZEN' / 'MANUAL DE MARCA MODO ZEN.pdf',
}

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
for slug, pdf in MANUALS.items():
    for i, page in enumerate(pymupdf.open(pdf)):
        target = out / f'{slug}-{i + 1:02d}.png'
        page.get_pixmap(dpi=200).save(target)
        print(target.name)
