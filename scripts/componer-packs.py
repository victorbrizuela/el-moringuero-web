"""Arma las fotos de los packs con los potes ya recortados, uno al lado del otro.

Uso:
    python3 scripts/componer-packs.py

Toma el pote de Moringa 400 recortado (fotos-originales/productos/moringa-400-1.png) y el de
Golden Mix, y los apoya sobre la misma línea de piso, al mismo tamaño y con un espacio chico
entre ellos, sin encimarse. Deja el resultado en fotos-originales/productos; después
scripts/fotos-producto.py los lleva al formato del sitio como al resto.
"""
from pathlib import Path

from PIL import Image

CARPETA = Path("fotos-originales/productos")
ESPACIO = 0.07  # espacio entre potes, como fracción del ancho de un pote


def pote_golden_mix() -> Image.Image:
    """El pote de Golden Mix sale del recorte guardado en golden-mix-pote.png."""
    return Image.open(CARPETA / "golden-mix-pote.png").convert("RGBA")


def componer(potes: list[Image.Image]) -> Image.Image:
    alto = max(p.height for p in potes)
    potes = [p.resize((round(p.width * alto / p.height), alto), Image.LANCZOS) for p in potes]
    hueco = round(potes[0].width * ESPACIO)
    ancho = sum(p.width for p in potes) + hueco * (len(potes) - 1)
    lienzo = Image.new("RGBA", (ancho, alto), (0, 0, 0, 0))
    x = 0
    for p in potes:
        lienzo.alpha_composite(p, (x, alto - p.height))
        x += p.width + hueco
    return lienzo


X2 = {
    "moringa-400": "moringa-400-1.png",
    "golden-mix-capsulas": "golden-mix-pote.png",
    "moringa-vitc-comprimidos": "moringa-vitc-comprimidos-1.png",
    "golden-mix-comprimidos": "golden-mix-comprimidos-1.webp",
}


def main() -> None:
    moringa = Image.open(CARPETA / "moringa-400-1.png").convert("RGBA")
    moringa = moringa.crop(moringa.getbbox())
    golden = pote_golden_mix()
    golden = golden.crop(golden.getbbox())
    componer([moringa, golden, moringa]).save(CARPETA / "combo-3-meses-1.png")
    componer([moringa, moringa, moringa]).save(CARPETA / "pack-3-meses-1.png")
    # Packs x2: dos potes iguales, lado a lado.
    for nombre, archivo in X2.items():
        pote = Image.open(CARPETA / archivo).convert("RGBA")
        pote = pote.crop(pote.getbbox())
        componer([pote, pote]).save(CARPETA / f"{nombre}-x2-1.png")


if __name__ == "__main__":
    main()
