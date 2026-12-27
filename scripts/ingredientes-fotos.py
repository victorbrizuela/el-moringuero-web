"""Fotos de la guía de ingredientes: un cuadrado (tarjetas y chips) y una ancha 16:9 (cabecera de Ingredientes).

Cada recorte elige dónde está el ingrediente en la foto original (centro en fracciones de ancho y alto),
para que el encuadre lo muestre entero y no se corte al pasar de cuadrado a apaisado.
Originales en fotos-originales/stock/ingredientes (créditos en CREDITOS-FOTOS.md).
"""
from pathlib import Path
from PIL import Image, ImageFilter

RAIZ = Path(__file__).resolve().parent.parent
ORIG = RAIZ / 'fotos-originales/stock/ingredientes'
SALIDA = RAIZ / 'public/img/ingredientes'

# id: (archivo original o None para usar el cuadrado ya publicado, centro del cuadrado, centro del ancho, zoom del ancho)
FOTOS = {
    'ibiscus': ('hibiscus.jpg', (0.5, 0.36), (0.5, 0.30), 1.0),
    'graviola': ('graviola-arbol.jpg', (0.30, 0.5), (0.42, 0.5), 1.0),
    'ortiga': ('ortiga.jpg', (0.5, 0.5), (0.5, 0.5), 1.0),
    'pasionaria': ('pasionaria-flor.jpg', (0.5, 0.5), (0.5, 0.56), 1.0),
    'jengibre': ('jengibre.jpg', (0.5, 0.5), (0.5, 0.51), 1.0),
    'magnesio': ('magnesio-semillas.jpg', (0.5, 0.5), (0.5, 0.5), 1.0),
    'vitamina-b6': ('vitamina-b6.jpg', (0.4, 0.5), (0.5, 0.5), 1.0),
    'te-verde': ('te-verde-plantas.jpg', (0.5, 0.5), (0.5, 0.5), 1.0),
    # Las que Victor dio por buenas: solo se agrega la versión ancha, desde el cuadrado publicado.
    'centella': (None, None, (0.5, 0.5), 1.0),
    'curcuma': (None, None, (0.5, 0.5), 1.0),
    'frambuesa': (None, None, (0.5, 0.42), 1.0),
    'melena': (None, None, (0.5, 0.55), 1.0),
    'moringa': (None, None, (0.5, 0.45), 1.0),
    'pimienta': (None, None, (0.5, 0.6), 1.0),
    'reishi': (None, None, (0.5, 0.55), 1.0),
    'vitamina-c': (None, None, (0.5, 0.5), 1.0),
    'zinc': (None, None, (0.5, 0.5), 1.0),
}


# Fotos de fondo liso que se agrandan a los costados antes del recorte ancho.
AMPLIAR = {'jengibre'}


def recortar(img, proporcion, centro, zoom=1.0):
    w, h = img.size
    cw = min(w, h * proporcion) / zoom
    ch = cw / proporcion
    cx, cy = centro[0] * w, centro[1] * h
    x = min(max(cx - cw / 2, 0), w - cw)
    y = min(max(cy - ch / 2, 0), h - ch)
    return img.crop((round(x), round(y), round(x + cw), round(y + ch)))


def ampliar_fondo(img, ancho):
    """Agranda a los costados una foto de fondo liso (para que el ingrediente entre entero en 16:9)."""
    # El borde derecho de la foto tiene una sombra: se usa solo la parte clara y cada costado
    # se completa con el color de su propio borde, fila por fila, para que no se vea la unión.
    img = img.crop((0, 0, round(img.width * 0.78), img.height))
    w, h = img.size
    izq = (ancho - w) // 2
    lienzo = Image.new('RGB', (ancho, h))
    lienzo.paste(img.crop((0, 0, 1, h)).resize((izq, h)), (0, 0))
    lienzo.paste(img, (izq, 0))
    lienzo.paste(img.crop((w - 1, 0, w, h)).resize((ancho - w - izq, h)), (izq + w, 0))
    return lienzo


def guardar(img, nombre, ancho, chico):
    alto = round(ancho * img.height / img.width)
    grande = img.resize((ancho, alto), Image.LANCZOS)
    grande.save(SALIDA / f'{nombre}.webp', 'WEBP', quality=88, method=6)
    c = img.resize((chico, round(chico * img.height / img.width)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=0.6, percent=60, threshold=2))
    c.save(SALIDA / f'{nombre}-600.webp', 'WEBP', quality=86, method=6)


for id_, (archivo, centro_cuadrado, centro_ancho, zoom) in FOTOS.items():
    if archivo:
        img = Image.open(ORIG / archivo).convert('RGB')
        guardar(recortar(img, 1, centro_cuadrado), id_, 1200, 600)
        ancha = ampliar_fondo(img, 2400) if id_ in AMPLIAR else img
        guardar(recortar(ancha, 16 / 9, centro_ancho, zoom), f'{id_}-ancho', 1600, 600)
    else:
        img = Image.open(SALIDA / f'{id_}.webp').convert('RGB')
        guardar(recortar(img, 16 / 9, centro_ancho, zoom), f'{id_}-ancho', 1200, 600)
    print('listo', id_)
