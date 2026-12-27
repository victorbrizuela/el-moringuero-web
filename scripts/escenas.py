"""Segunda foto de cada producto: el mismo frasco de la portada, en el mismo lugar y tamaño,
con los ingredientes detrás.

Uso:
    python3 scripts/escenas.py            (todas)
    python3 scripts/escenas.py golden-mix (solo las que empiezan así)

Toma la foto de portada ya lista (public/img/productos/<slug>-1.webp, o -x2-1 para los packs) y le
pone detrás los ingredientes de un collage de Mercado Libre (fotos-originales/collages-ml). Los
ingredientes se escalan y se mueven con la misma cuenta que lleva el frasco del collage al frasco de
la portada, así la composición queda como en el original y el frasco no cambia al pasar de foto.
Deja <slug>-escena.webp y su versión de 600 px en public/img/productos.
Necesita opencv-python-headless.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from collage import ML, ingredientes, pote, ubicar_frascos  # noqa: E402

SALIDA = Path("public/img/productos")

# portada, collage, PNG del frasco, frascos en el collage, frasco de referencia (índice) y ajustes
ESCENAS = [
    ("moringa-400-x2-1", "moringa-400-2.webp", "moringa-400-1.png", 2, None, {}),
    ("moringa-400-1", "moringa-400-2.webp", "moringa-400-1.png", 2, 1, {}),
    ("golden-mix-capsulas-x2-1", "golden-mix-capsulas-1.webp", "golden-mix-pote.png", 2, None, {"margen": 45}),
    ("golden-mix-capsulas-2", "golden-mix-capsulas-1.webp", "golden-mix-pote.png", 2, 1, {"margen": 45}),
    ("moringa-vitc-comprimidos-x2-1", "moringa-vitc-comprimidos-2.webp", "moringa-vitc-comprimidos-1.png", 2, None, {}),
    ("moringa-vitc-comprimidos-1", "moringa-vitc-capsulas-2.webp", "moringa-vitc-capsulas-1.png", 1, 0, {}),
    ("moringa-vitc-capsulas-1", "moringa-vitc-capsulas-2.webp", "moringa-vitc-capsulas-1.png", 1, 0, {}),
    # Cúrcuma Plus: se usa el collage ya arreglado (rama limpia y raíz metida detrás del frasco).
    ("curcuma-plus-1", "../productos/curcuma-plus-2.png", "curcuma-plus-1.png", 1, 0, {}),
]


def cajas_portada(img: Image.Image) -> list[tuple[int, int, int, int]]:
    """Cajas de los frascos en la portada: columnas con contenido separadas por aire."""
    a = np.asarray(img)[..., 3] > 200
    cols = a.any(0)
    cajas, x = [], 0
    while x < len(cols):
        if cols[x]:
            x0 = x
            while x < len(cols) and cols[x]:
                x += 1
            filas = np.nonzero(a[:, x0:x].any(1))[0]
            if x - x0 > 40:
                cajas.append((x0, filas[0], x - x0, filas[-1] - filas[0] + 1))
        x += 1
    return cajas


def cerrar_hueco(capa: Image.Image, cajas, ref: int) -> Image.Image:
    """Para la foto de un frasco solo hecha con un collage de dos: los ingredientes del otro frasco
    se corren hasta el que queda, como si el otro no estuviera."""
    import cv2
    arr = np.asarray(capa).copy()
    k, lab, st, cen = cv2.connectedComponentsWithStats((arr[..., 3] > 10).astype(np.uint8), 8)
    otro = 1 - ref
    corrimiento = cajas[ref][0] - cajas[otro][0]
    borde = cajas[otro][0] + cajas[otro][2] if otro < ref else cajas[otro][0]
    salida = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    mover = np.zeros(arr.shape[:2], bool)
    for i in range(1, k):
        if (cen[i][0] < borde) if otro < ref else (cen[i][0] > borde):
            mover |= lab == i
    quietos = arr.copy(); quietos[mover, 3] = 0
    movidos = arr.copy(); movidos[~mover, 3] = 0
    salida.alpha_composite(Image.fromarray(quietos, "RGBA"))
    capa_m = Image.fromarray(movidos, "RGBA")
    salida.paste(capa_m, (corrimiento, 0), capa_m)
    return salida


def suavizar_bordes(img: Image.Image, ancho: int = 60) -> Image.Image:
    """Lo que toca el borde de la foto se desvanece en vez de cortarse en seco."""
    a = np.asarray(img).copy()
    h, w = a.shape[:2]
    rampa = lambda n: np.clip(np.arange(n) / ancho, 0, 1)
    fx = np.minimum(rampa(w), rampa(w)[::-1]); fy = np.minimum(rampa(h), rampa(h)[::-1])
    a[..., 3] = (a[..., 3] * np.minimum(fx[None, :], fy[:, None])).astype(np.uint8)
    return Image.fromarray(a, "RGBA")


def escena(portada: str, collage: str, frasco_png: str, n: int, ref, ajustes: dict) -> Image.Image:
    base = Image.open(SALIDA / f"{portada}.webp").convert("RGBA")
    col = Image.open(ML / collage)
    frasco = pote(frasco_png)
    cajas_c = ubicar_frascos(col, frasco, n)
    cajas_p = cajas_portada(base)
    if ref is None:  # todos los frascos: se alinea el grupo entero
        def grupo(c):
            x0 = min(b[0] for b in c); y0 = min(b[1] for b in c)
            return x0, y0, max(b[0] + b[2] for b in c) - x0, max(b[1] + b[3] for b in c) - y0
        cc, cp = grupo(cajas_c), grupo(cajas_p)
    else:
        cc, cp = cajas_c[ref], cajas_p[0]
    escala = cp[3] / cc[3]
    capa = ingredientes(col, frasco, cajas_c, **ajustes)
    if ref is not None and n > 1:
        capa = cerrar_hueco(capa, cajas_c, ref)
    capa = capa.resize((round(capa.width * escala), round(capa.height * escala)), Image.LANCZOS)
    dx = round(cp[0] + cp[2] / 2 - (cc[0] + cc[2] / 2) * escala)
    dy = round(cp[1] - cc[1] * escala)
    lienzo = Image.new("RGBA", base.size, (0, 0, 0, 0))
    lienzo.paste(capa, (dx, dy), capa)
    lienzo = suavizar_bordes(lienzo)
    lienzo.alpha_composite(base)
    return lienzo


def main() -> None:
    solo = sys.argv[1:]
    for portada, *resto in ESCENAS:
        if solo and not any(portada.startswith(x) for x in solo):
            continue
        img = escena(portada, *resto)
        nombre = portada.removesuffix("-1").removesuffix("-2") + "-escena"
        img.save(SALIDA / f"{nombre}.webp", quality=88)
        img.resize((600, 600), Image.LANCZOS).save(SALIDA / f"{nombre}-600.webp", quality=86)
        print(nombre)


if __name__ == "__main__":
    main()
