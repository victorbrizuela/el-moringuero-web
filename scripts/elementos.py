"""Arma la biblioteca de ingredientes recortados (fotos-originales/elementos) para las escenas.

Uso:
    python3 scripts/elementos.py

- rama-moringa: la rama del collage de Moringa con vitamina C en cápsulas.
- hojas-te: las dos hojas verdes del collage de Golden Mix.
- hibisco: flor de hibisco de Pexels (foto 721985, fondo negro), recortada por luminosidad.
- hexagono-mg / hexagono-zn: un hexágono con el símbolo del mineral, para el magnesio y el zinc.
Necesita opencv-python-headless.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
from collage import ML, ingredientes, pote, ubicar_frascos  # noqa: E402

SALIDA = Path("fotos-originales/elementos")
FUENTE = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"


def capa(collage: str, frasco: str, n: int, **kw) -> Image.Image:
    col = Image.open(ML / collage)
    f = pote(frasco)
    return ingredientes(col, f, ubicar_frascos(col, f, n), **kw)


def recorte(img: Image.Image, caja, solo_verde=False) -> Image.Image:
    img = img.crop(caja)
    if solo_verde:
        a = np.asarray(img).copy()
        r, g, b = (a[..., i].astype(int) for i in range(3))
        a[~((g > r + 8) & (g > b)), 3] = 0
        img = Image.fromarray(a, "RGBA")
    return img.crop(img.getbbox())


def hibisco() -> Image.Image:
    foto = Image.open("fotos-originales/stock/px-721985.jpg").convert("RGB")
    a = np.asarray(foto).astype(np.float32) / 255
    alpha = np.clip((a.max(2) - 0.05) / 0.10, 0, 1)
    color = np.clip(a / np.maximum(alpha[..., None], 1e-3), 0, 1)  # quita el negro pegado al borde
    img = Image.fromarray(np.dstack([color * 255, alpha * 255]).astype(np.uint8), "RGBA")
    return img.crop(img.getbbox())


def hexagono(simbolo: str, color: tuple[int, int, int], lado: int = 600) -> Image.Image:
    """Hexágono plano con un degradé suave y el símbolo del mineral."""
    s = 4
    L = lado * s
    c, r = L / 2, L * 0.46
    pts = lambda rr: [(c + rr * np.cos(np.pi / 6 + k * np.pi / 3), c + rr * np.sin(np.pi / 6 + k * np.pi / 3)) for k in range(6)]
    mascara = Image.new("L", (L, L), 0)
    ImageDraw.Draw(mascara).polygon(pts(r), fill=255)
    claro = np.array([min(255, v * 0.6 + 255 * 0.4) for v in color])
    t = np.linspace(0, 1, L)[:, None, None]
    grad = (claro * (1 - t) + np.array(color) * t).repeat(L, 1)
    img = Image.fromarray(np.dstack([grad, np.asarray(mascara)]).astype(np.uint8), "RGBA")
    d = ImageDraw.Draw(img)
    d.line(pts(r * 0.88) + [pts(r * 0.88)[0]], fill=(255, 255, 255, 110), width=int(L * 0.008))
    f = ImageFont.truetype(FUENTE, int(L * 0.28))
    d.text((c, c), simbolo, font=f, fill=(255, 255, 255, 250), anchor="mm")
    return img.resize((lado, lado), Image.LANCZOS)


def main() -> None:
    SALIDA.mkdir(exist_ok=True)
    vitc = capa("moringa-vitc-capsulas-2.webp", "moringa-vitc-capsulas-1.png", 1)
    recorte(vitc, (539, 0, 881, 428)).save(SALIDA / "rama-moringa.png")
    gm = capa("golden-mix-capsulas-1.webp", "golden-mix-pote.png", 2, margen=45)
    recorte(gm, (730, 60, 900, 215), solo_verde=True).save(SALIDA / "hojas-te.png")
    hibisco().save(SALIDA / "hibisco.png")
    hexagono("Mg", (122, 104, 170)).save(SALIDA / "hexagono-mg.png")
    hexagono("Mg", (80, 160, 190)).save(SALIDA / "hexagono-mg-celeste.png")
    hexagono("Zn", (150, 150, 158)).save(SALIDA / "hexagono-zn.png")
    for p in sorted(SALIDA.glob("*.png")):
        print(p, Image.open(p).size)


if __name__ == "__main__":
    main()
