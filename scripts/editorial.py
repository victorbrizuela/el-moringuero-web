"""Fotos de stock (Pexels y Unsplash, licencia libre) para portada, bandas e ingredientes.

Toma los originales de fotos-originales/stock/, los recorta con un punto de interés,
les aplica el mismo tratamiento de color (cálido y suave) y escribe las versiones web.
Uso: python3 scripts/editorial.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance

RAIZ = Path(__file__).resolve().parent.parent
ORIG = RAIZ / 'fotos-originales' / 'stock'

# nombre: (archivo, carpeta, proporción ancho/alto, foco x, foco y, saturación, anchos)
# Solo las que van a todo el ancho (portada, Nosotros) llevan la versión de 2000 px (ver srcSet con `wide`).
FOTOS = {
    'portada':      ('px-37911579', 'editorial', 16 / 9, .55, .45, 1.08, (600, 1200, 2000)),
    'hojas-oscuras': ('px-37911594', 'editorial', 4 / 5, .5, .5, 1.0, (600, 1200)),
    'hojas-sol':    ('un-1790053101987-edded0e97537', 'editorial', 4 / 5, .5, .5, 1.0, (600, 1200)),
    'polvo-mesa':   ('un-1652757359639-575cbb557a38', 'editorial', 4 / 5, .4, .5, 1.0, (600, 1200)),
    'hojas-luz':    ('px-37937214', 'editorial', 4 / 5, .5, .5, 1.0, (600, 1200)),
    # Recetas: todas en 4:5, cálidas, con la comida en primer plano
    'batido':       ('un-1610970881699-44a5587cabec', 'editorial', 4 / 5, .5, .55, 1.0, (600, 1200)),
    'mate':         ('un-1784475844948-e9abada34215', 'editorial', 4 / 5, .45, .5, 1.0, (600, 1200)),
    'ensalada':     ('un-1631311309788-9a37722d05f6', 'editorial', 4 / 5, .5, .55, 1.0, (600, 1200)),
    'infusion':     ('px-37454564', 'editorial', 4 / 5, .5, .5, 1.0, (600, 1200)),
    'chipa':        ('un-1559141680-d0bd7bc5af84', 'editorial', 4 / 5, .5, .62, 1.0, (600, 1200)),
    'limonada':     ('un-1507281549113-040fcfef650e', 'editorial', 4 / 5, .42, .5, 1.0, (600, 1200)),
    'hummus':       ('un-1673960854897-749f9d9ebafc', 'editorial', 4 / 5, .45, .55, 1.0, (600, 1200)),
    # Selva misionera (portada): río entre selva en Misiones y camino de tierra colorada en la misma selva atlántica
    'selva':        ('un-1690556193818-21b494a00896', 'editorial', 16 / 9, .5, .5, 1.0, (600, 1200, 2000)),
    'camino-colorado': ('un-1662735090003-2f0215886b8b', 'editorial', 21 / 9, .55, .7, 1.05, (600, 1200, 2000)),
    'tierra-colorada': ('un-1662735090003-2f0215886b8b', 'editorial', 4 / 5, .55, .6, 1.05, (600, 1200)),
    # Nosotros
    'hojas-calidas': ('un-1731918734213-cd9a81a3184a', 'editorial', 16 / 9, .5, .45, 1.0, (600, 1200, 2000)),
    'plantin':      ('un-1794113080291-1e3af1af585f', 'editorial', 4 / 5, .5, .55, 1.0, (600, 1200)),
    'secado':       ('un-1627654315169-036fc27b7c33', 'editorial', 4 / 5, .5, .45, 1.0, (600, 1200)),
    # Ingredientes, cuadradas
    'moringa':      ('px-30726910', 'ingredientes', 1, .5, .4, 1.0, (600, 1200)),
    'curcuma':      ('un-1741513599050-487ccfb86275', 'ingredientes', 1, .5, .5, 1.0, (600, 1200)),
    'jengibre':     ('un-1635843104103-ddd88e1c5141', 'ingredientes', 1, .45, .55, 1.0, (600, 1200)),
    'pimienta':     ('un-1649952052743-5e8f37c348c5', 'ingredientes', 1, .5, .5, 1.0, (600, 1200)),
    'ibiscus':      ('un-1790229883501-a7cc2d041b14', 'ingredientes', 1, .5, .5, 1.0, (600, 1200)),
    'te-verde':     ('un-1546852199-2d8e8c4aaada', 'ingredientes', 1, .6, .5, 1.0, (600, 1200)),
    'centella':     ('un-1750437527283-2958f14e15ce', 'ingredientes', 1, .5, .5, 1.0, (600, 1200)),
    'reishi':       ('px-29215990', 'ingredientes', 1, .5, .5, 1.05, (600, 1200)),
    'melena':       ('un-1733065043057-164f79e7c7f3', 'ingredientes', 1, .5, .5, 1.0, (600, 1200)),
    'vitamina-c':   ('un-1605986723344-f60873d873fa', 'ingredientes', 1, .5, .5, 1.0, (600, 1200)),
    'magnesio':     ('un-1593095948071-474c5cc2989d', 'ingredientes', 1, .6, .5, 1.0, (600, 1200)),
    'zinc':         ('un-1534259362708-6d0c72ccdf3e', 'ingredientes', 1, .53, .5, 1.0, (600, 1200)),
    # Líneas de la tienda
}


def recortar(im, prop, fx, fy):
    w, h = im.size
    if w / h > prop:
        nw, nh = round(h * prop), h
    else:
        nw, nh = w, round(w / prop)
    x = min(max(round(fx * w - nw / 2), 0), w - nw)
    y = min(max(round(fy * h - nh / 2), 0), h - nh)
    return im.crop((x, y, x + nw, y + nh))


def tratar(im, sat):
    """Cálido y suave: un poco más de rojo, un poco menos de azul y negros levemente levantados."""
    r, g, b = im.split()
    r = r.point(lambda v: min(255, round(v * 1.03 + 2)))
    b = b.point(lambda v: round(v * 0.96))
    im = Image.merge('RGB', (r, g, b))
    im = im.point(lambda v: round(10 + v * 245 / 255))
    return ImageEnhance.Color(im).enhance(sat)


# Con nombres como argumentos, procesa solo esas fotos.
for nombre, (archivo, carpeta, prop, fx, fy, sat, anchos) in FOTOS.items():
    if sys.argv[1:] and nombre not in sys.argv[1:]:
        continue
    im = Image.open(ORIG / f'{archivo}.jpg').convert('RGB')
    im = tratar(recortar(im, prop, fx, fy), sat)
    destino = RAIZ / 'public' / 'img' / carpeta
    destino.mkdir(parents=True, exist_ok=True)
    mayor = max(anchos)
    for ancho in anchos:
        alto = round(ancho / prop)
        sufijo = '' if ancho == mayor else f'-{ancho}'
        im.resize((ancho, alto), Image.LANCZOS).save(destino / f'{nombre}{sufijo}.webp', 'WEBP', quality=80, method=6)
    print(nombre, im.size)
