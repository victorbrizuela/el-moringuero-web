"""Fotos para productos que todavía no tienen la suya: potes con etiqueta nueva y goteros de tintura.

Uso:
    python3 scripts/etiquetas.py

- Potes (reishi, melena de león, yacón): toma el pote de Moringa con magnesio ya igualado y
  le pinta encima el frente de la etiqueta con el color y el nombre de cada producto, con la
  misma curvatura de luz del frasco. Se ven como el resto de la línea.
- Tinturas: el mismo pote, con tapa verde como los de moringa y la etiqueta de la línea de
  tinturas (franja del color de cada planta).
Deja PNG en fotos-originales/productos; después scripts/fotos-producto.py los lleva al formato del sitio.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

PRODUCTOS = Path("fotos-originales/productos")
BASE = PRODUCTOS / "moringa-magnesio-1.png"
LIGHT = "/usr/share/fonts/opentype/inter/Inter-ExtraLight.otf"
REG = "/usr/share/fonts/opentype/inter/Inter-Regular.otf"
MED = "/usr/share/fonts/opentype/inter/Inter-Medium.otf"

# Frente de la etiqueta del pote de base (px del PNG): columnas y filas.
FX0, FX1 = 58, 650
FY0, FY1 = 796, 1460
BANDA = 1110  # donde termina la franja de color y empieza el blanco
SELLO = (195, 818, 478, 985)  # el sello de El Moringuero, se reusa tal cual

POTES = [
    ("reishi-1", (122, 48, 38), "REISHI", "+ VITAMINA B6", "Suplemento dietario a base de hongo reishi y vitamina B6 en comprimidos."),
    ("melena-de-leon-1", (168, 132, 84), "MELENA", "DE LEÓN + B6", "Suplemento dietario a base de hongo melena de león y vitamina B6 en comprimidos."),
    ("centella-vitc-1", (70, 128, 96), "CENTELLA", "+ VITAMINA C", "Suplemento dietario a base de centella asiática y vitamina C en comprimidos."),
    ("yacon-comprimidos-1", (176, 104, 44), "YACÓN", "COMPRIMIDOS", "Suplemento dietario a base de raíz de yacón en comprimidos."),
]


def texto_ajustado(d: ImageDraw.ImageDraw, xy, txt, fuente, tam, ancho_max, **kw):
    f = ImageFont.truetype(fuente, tam)
    while d.textlength(txt, font=f) > ancho_max and tam > 10:
        tam -= 2
        f = ImageFont.truetype(fuente, tam)
    d.text(xy, txt, font=f, **kw)


def sombra_cilindro(base: np.ndarray) -> np.ndarray:
    """Cuánta luz recibe cada columna del frente, leída del blanco de la etiqueta original."""
    fila = base[FY1 - 150:FY1 - 60, :, :3].mean(axis=(0, 2))
    f = np.clip(fila / np.percentile(fila[FX0:FX1], 95), 0.35, 1.0)
    return np.convolve(f, np.ones(15) / 15, mode="same")


TAPA_HASTA = 292  # filas de la tapa en el PNG de base


def teñir_tapa(arr: np.ndarray, rgb) -> np.ndarray:
    """Cambia el color de la tapa conservando sus luces y sombras."""
    t = arr[:TAPA_HASTA, :, :3]
    lum = t.mean(2, keepdims=True)
    ref = np.percentile(lum[arr[:TAPA_HASTA, :, 3] > 200], 60)
    arr = arr.copy()
    arr[:TAPA_HASTA, :, :3] = np.clip(np.array(rgb)[None, None, :] * (lum / ref), 0, 255)
    return arr


def pote(nombre, color, linea1, linea2, descripcion, tapa=None, tam2=104):
    base_img = Image.open(BASE).convert("RGBA")
    base = np.asarray(base_img).astype(np.float32)
    w, h = FX1 - FX0, FY1 - FY0
    et = Image.new("RGB", (w, h), (250, 249, 246))
    d = ImageDraw.Draw(et)
    d.rectangle((0, 0, w, BANDA - FY0), fill=color)
    sello = base_img.crop(SELLO)
    et.paste(sello, (SELLO[0] - FX0, SELLO[1] - FY0), sello)
    texto_ajustado(d, (w / 2, 262), linea1, LIGHT, 118, w - 40, fill=(255, 255, 255), anchor="mm")
    texto_ajustado(d, (w / 2, 392), linea2, LIGHT, tam2, w - 40, fill=(30, 28, 30), anchor="mm")
    f = ImageFont.truetype(REG, 26)
    palabras, lineas, actual = descripcion.split(), [], ""
    for p in palabras:
        prueba = f"{actual} {p}".strip()
        if d.textlength(prueba, font=f) > w - 50:
            lineas.append(actual); actual = p
        else:
            actual = prueba
    lineas.append(actual)
    for i, l in enumerate(lineas):
        d.text((24, 470 + i * 36), l, font=f, fill=(40, 38, 40))
    d.line((14, 600, w - 14, 600), fill=(60, 60, 60), width=2)
    d.text((24, 616), "INDUSTRIA ARGENTINA", font=ImageFont.truetype(REG, 20), fill=(60, 58, 60))
    arr = np.asarray(et).astype(np.float32) * sombra_cilindro(base)[FX0:FX1][None, :, None]
    out = base.copy()
    m = base[FY0:FY1, FX0:FX1, 3:] / 255
    out[FY0:FY1, FX0:FX1, :3] = arr * m + base[FY0:FY1, FX0:FX1, :3] * (1 - m)
    if tapa:
        out = teñir_tapa(out, tapa)
    Image.fromarray(out.astype(np.uint8), "RGBA").save(PRODUCTOS / f"{nombre}.png")
    print(nombre)


# Las tinturas van en el mismo frasco que los potes de moringa: misma tapa verde y etiqueta de la
# línea, con la franja del color de cada planta.
VERDE_TAPA = (24, 92, 54)
TINTURAS = [
    ("tintura-moringa", "MORINGA", "moringa", (94, 145, 48)),
    ("tintura-te-verde", "TÉ VERDE", "té verde", (78, 128, 74)),
    ("tintura-jengibre", "JENGIBRE", "jengibre", (196, 146, 44)),
    ("tintura-graviola", "GRAVIOLA", "graviola", (104, 140, 84)),
    ("tintura-moringa-graviola", "MORINGA + GRAVIOLA", "moringa y graviola", (94, 145, 48)),
    ("tintura-te-verde-moringa", "TÉ VERDE + MORINGA", "té verde y moringa", (78, 128, 74)),
    ("tintura-carqueja", "CARQUEJA", "carqueja", (122, 140, 62)),
    ("tintura-frambuesa", "FRAMBUESA", "frambuesa", (168, 48, 74)),
    ("tintura-pasionaria-moringa", "PASIONARIA + MORINGA", "pasionaria y moringa", (112, 78, 142)),
]


def main() -> None:
    for p in POTES:
        pote(*p)
    for nombre, titulo, planta, color in TINTURAS:
        pote(f"{nombre}-1", color, titulo, "TINTURA MADRE", f"Tintura madre de {planta}.", tapa=VERDE_TAPA, tam2=92)


if __name__ == "__main__":
    main()
