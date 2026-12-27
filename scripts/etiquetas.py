"""Fotos para productos que todavía no tienen la suya: potes con etiqueta nueva y goteros de tintura.

Uso:
    python3 scripts/etiquetas.py

- Potes (reishi, melena de león, yacón): toma el pote de Moringa con magnesio ya igualado y
  le pinta encima el frente de la etiqueta con el color y el nombre de cada producto, con la
  misma curvatura de luz del frasco. Se ven como el resto de la línea.
- Tinturas: dibuja un frasco gotero de vidrio ámbar con la etiqueta de la línea de tinturas,
  una franja de color arriba con el sello de El Moringuero, como en los potes.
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


def pote(nombre, color, linea1, linea2, descripcion):
    base_img = Image.open(BASE).convert("RGBA")
    base = np.asarray(base_img).astype(np.float32)
    w, h = FX1 - FX0, FY1 - FY0
    et = Image.new("RGB", (w, h), (250, 249, 246))
    d = ImageDraw.Draw(et)
    d.rectangle((0, 0, w, BANDA - FY0), fill=color)
    sello = base_img.crop(SELLO)
    et.paste(sello, (SELLO[0] - FX0, SELLO[1] - FY0), sello)
    texto_ajustado(d, (w / 2, 262), linea1, LIGHT, 118, w - 40, fill=(255, 255, 255), anchor="mm")
    texto_ajustado(d, (w / 2, 392), linea2, LIGHT, 104, w - 40, fill=(30, 28, 30), anchor="mm")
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
    Image.fromarray(out.astype(np.uint8), "RGBA").save(PRODUCTOS / f"{nombre}.png")
    print(nombre)


TINTURAS = [
    ("tintura-moringa", "MORINGA", "", (94, 145, 48)),
    ("tintura-te-verde", "TÉ VERDE", "", (78, 128, 74)),
    ("tintura-jengibre", "JENGIBRE", "", (208, 160, 58)),
    ("tintura-graviola", "GRAVIOLA", "", (112, 150, 92)),
    ("tintura-moringa-graviola", "MORINGA", "+ GRAVIOLA", (94, 145, 48)),
    ("tintura-te-verde-moringa", "TÉ VERDE", "+ MORINGA", (78, 128, 74)),
    ("tintura-carqueja", "CARQUEJA", "", (132, 150, 70)),
    ("tintura-frambuesa", "FRAMBUESA", "", (176, 52, 78)),
    ("tintura-pasionaria-moringa", "PASIONARIA", "+ MORINGA", (120, 82, 150)),
]


def gotero(nombre, linea1, linea2, color, sello: Image.Image):
    S = 3  # se dibuja grande y se achica, para bordes suaves
    W, H = 300 * S, 860 * S
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    cuerpo = Image.new("L", (W, H), 0)
    dc = ImageDraw.Draw(cuerpo)
    bx0, bx1, by0, by1 = 20 * S, 280 * S, 330 * S, 850 * S
    dc.rounded_rectangle((bx0, by0, bx1, by1), radius=34 * S, fill=255)
    dc.pieslice((bx0, by0 - 70 * S, bx1, by0 + 70 * S), 180, 360, fill=255)  # hombro
    dc.rectangle((105 * S, 225 * S, 195 * S, by0), fill=255)  # cuello
    # vidrio ámbar: oscuro en el centro, luz en los costados, como los potes editados
    x = np.linspace(0, 1, W)
    luz = 0.25 + 0.55 * np.exp(-((x - 0.2) / 0.07) ** 2) + 0.35 * np.exp(-((x - 0.82) / 0.06) ** 2)
    ambar = np.array([118, 54, 18])
    vidrio = (ambar[None, :] * luz[:, None]).clip(0, 255)
    vidrio = np.repeat(vidrio[None, :, :], H, 0)
    capa = np.dstack([vidrio, np.asarray(cuerpo)]).astype(np.uint8)
    img.alpha_composite(Image.fromarray(capa, "RGBA"))
    d = ImageDraw.Draw(img)
    # tapa gotero: anillo estriado y pera de goma
    d.rounded_rectangle((90 * S, 150 * S, 210 * S, 245 * S), radius=8 * S, fill=(22, 22, 22))
    for i in range(14):
        xx = 96 * S + i * 8 * S
        d.line((xx, 156 * S, xx, 240 * S), fill=(48, 48, 48), width=2 * S)
    d.rounded_rectangle((112 * S, 20 * S, 188 * S, 160 * S), radius=36 * S, fill=(30, 30, 30))
    d.ellipse((122 * S, 30 * S, 140 * S, 110 * S), fill=(70, 70, 70))
    # etiqueta
    ex0, ex1, ey0, ey1 = bx0, bx1, 430 * S, 780 * S
    et = Image.new("RGB", (ex1 - ex0, ey1 - ey0), (250, 247, 238))
    de = ImageDraw.Draw(et)
    banda = 120 * S
    de.rectangle((0, 0, et.width, banda), fill=color)
    sw = 130 * S
    s = sello.resize((sw, round(sello.height * sw / sello.width)), Image.LANCZOS)
    et.paste(s, ((et.width - sw) // 2, (banda - s.height) // 2), s)
    texto_ajustado(de, (et.width / 2, banda + 34 * S), "TINTURA MADRE", MED, 17 * S, et.width - 30 * S, fill=(90, 86, 80), anchor="mm")
    texto_ajustado(de, (et.width / 2, banda + 92 * S), linea1, LIGHT, 50 * S, et.width - 26 * S, fill=(30, 28, 30), anchor="mm")
    if linea2:
        texto_ajustado(de, (et.width / 2, banda + 148 * S), linea2, LIGHT, 34 * S, et.width - 26 * S, fill=tuple(int(c * 0.8) for c in color), anchor="mm")
    de.line((20 * S, et.height - 50 * S, et.width - 20 * S, et.height - 50 * S), fill=color, width=2 * S)
    texto_ajustado(de, (et.width / 2, et.height - 26 * S), "INDUSTRIA ARGENTINA", REG, 11 * S, et.width, fill=(90, 86, 80), anchor="mm")
    xe = np.linspace(-1, 1, et.width)
    curva = (0.62 + 0.38 * np.sqrt(1 - np.clip(xe, -0.999, 0.999) ** 2)) * (1 + 0.08 * np.exp(-((xe + 0.45) / 0.15) ** 2))
    eta = (np.asarray(et).astype(np.float32) * curva[None, :, None]).clip(0, 255).astype(np.uint8)
    img.paste(Image.fromarray(eta), (ex0, ey0), Image.fromarray(np.asarray(cuerpo)[ey0:ey1, ex0:ex1]))
    # brillo vertical sobre el vidrio y la etiqueta
    brillo = Image.new("L", (W, H), 0)
    ImageDraw.Draw(brillo).rounded_rectangle((52 * S, 360 * S, 66 * S, 820 * S), radius=7 * S, fill=70)
    brillo = brillo.filter(ImageFilter.GaussianBlur(6 * S))
    blanco = Image.new("RGBA", (W, H), (255, 255, 255, 0))
    blanco.putalpha(Image.fromarray(np.minimum(np.asarray(brillo), np.asarray(img)[..., 3])))
    img.alpha_composite(blanco)
    img = img.resize((W // S, H // S), Image.LANCZOS)
    img.save(PRODUCTOS / f"{nombre}-1.png")
    print(nombre)


def main() -> None:
    for p in POTES:
        pote(*p)
    sello = Image.open(BASE).convert("RGBA").crop(SELLO)
    for t in TINTURAS:
        gotero(*t, sello)


if __name__ == "__main__":
    main()
