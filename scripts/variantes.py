"""Genera la versión chica (600 px de ancho) de cada foto, para celulares y tarjetas.

Uso:
    python3 scripts/variantes.py public/img/productos public/img/cultivo

Por cada foto.webp escribe foto-600.webp al lado. El sitio elige sola cuál bajar (ver srcSet en src/lib/asset.ts).
"""
import sys
from pathlib import Path

from PIL import Image

ANCHO = 600

for carpeta in sys.argv[1:]:
    for foto in sorted(Path(carpeta).glob("*.webp")):
        if foto.stem.endswith(f"-{ANCHO}"):
            continue
        img = Image.open(foto)
        if img.width <= ANCHO:
            continue
        alto = round(img.height * ANCHO / img.width)
        destino = foto.with_name(f"{foto.stem}-{ANCHO}.webp")
        img.resize((ANCHO, alto), Image.LANCZOS).save(destino, "WEBP", quality=82, method=6)
        print(f"{destino.name:40} {destino.stat().st_size // 1024} KB")
