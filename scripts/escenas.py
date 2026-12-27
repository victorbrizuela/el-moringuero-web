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
from PIL import Image, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
from collage import ML, ingredientes, pote, ubicar_frascos  # noqa: E402

import importlib.util  # noqa: E402

_spec = importlib.util.spec_from_file_location("fotos_producto", Path(__file__).parent / "fotos-producto.py")
_fp = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_fp)
guardar = _fp.guardar  # mismo formato y calidad que las portadas

SALIDA = Path("public/img/productos")

# portada, collage, PNG del frasco, frascos en el collage, frasco de referencia (índice) y ajustes
ESCENAS = [
    ("moringa-400-x2-1", "moringa-400-2.webp", "moringa-400-1.png", 2, None, {}),
    ("moringa-400-1", "moringa-400-2.webp", "moringa-400-1.png", 2, 1, {}),
    ("moringa-vitc-comprimidos-x2-1", "moringa-vitc-comprimidos-2.webp", "moringa-vitc-comprimidos-1.png", 2, None, {}),
    ("moringa-vitc-comprimidos-1", "moringa-vitc-capsulas-2.webp", "moringa-vitc-capsulas-1.png", 1, 0, {}),
    ("moringa-vitc-capsulas-1", "moringa-vitc-capsulas-2.webp", "moringa-vitc-capsulas-1.png", 1, 0, {}),
    # Cúrcuma Plus: se usa el collage ya arreglado (rama limpia y raíz metida detrás del frasco).
    ("curcuma-plus-1", "../productos/curcuma-plus-2.png", "curcuma-plus-1.png", 1, 0, {}),
    # Golden Mix (cápsulas y comprimidos): lleva lo mismo que Cúrcuma Plus, así que se usa ese
    # collage limpio, dado vuelta para que no queden iguales. El de Mercado Libre traía un
    # resplandor blanco alrededor del frasco que no salía sin dejar manchas.
    ("golden-mix-capsulas-x2-1", "../productos/curcuma-plus-2.png", "curcuma-plus-1.png", 1, None, {"espejo": True}),
    ("golden-mix-capsulas-2", "../productos/curcuma-plus-2.png", "curcuma-plus-1.png", 1, 0, {"espejo": True}),
    ("golden-mix-comprimidos-x2-1", "../productos/curcuma-plus-2.png", "curcuma-plus-1.png", 1, None, {"espejo": True}),
    ("golden-mix-comprimidos-1", "../productos/curcuma-plus-2.png", "curcuma-plus-1.png", 1, 0, {"espejo": True}),
]

# Productos sin collage: ingredientes de fotos-originales/elementos puestos a mano.
# Las ramas y hojas salen desde detrás del frasco hacia afuera: cada una se apoya por la base del
# tallo en un punto escondido detrás del frasco y se gira para que apunte hacia donde se indica.
# Cada entrada: (elemento, y del punto de apoyo, ángulo, largo, x del punto de apoyo)
#   y y x en altos de frasco (y desde la tapa, x desde el eje del frasco);
#   ángulo en grados hacia donde apunta (0 derecha, -90 arriba, 180 izquierda);
#   largo: alto del elemento en altos de frasco.
# Los hexágonos (Mg, Zn) no tienen tallo: van derechos, centrados en el punto (x, y) que se indica.
ELEMENTOS = Path("fotos-originales/elementos")
# Base del tallo (fracción del ancho y alto del PNG) y hacia dónde apunta el elemento tal cual está.
TALLOS = {
    "rama-moringa": ((0.09, 0.80), -42),
    "hojas-te": ((0.36, 0.95), -68),
    "rosella": ((0.82, 0.99), -105),  # foto de Victor (fotos-originales/stock/rosella-victor.png)
}
MANUALES = {
    # Como Cúrcuma Plus: un elemento grande en cada esquina, asomando desde atrás del frasco.
    "hibiscus-1": [("rosella-a", 0.30, -14, 0.44, -0.28), ("hojas-te", 0.30, 0, 0.38, 0.22),
                   ("rosella-c", 0.76, 8, 0.40, -0.29), ("hexagono-zn", 0.74, 0, 0.27, 0.28)],
    "moringa-magnesio-1": [("rama-moringa", 0.40, -42, 0.68, 0.06), ("hexagono-mg", 0.48, 0, 0.34, -0.40), ("hexagono-mg", 0.80, 0, 0.18, -0.31)],
    "citrato-magnesio-1": [("hexagono-mg-celeste", 0.45, 0, 0.34, -0.38), ("hexagono-mg-celeste", 0.70, 0, 0.22, 0.37), ("hexagono-mg-celeste", 0.30, 0, 0.14, 0.33)],
    "polvo-40g-1": [("rama-moringa", 0.34, -40, 0.66, 0.06), ("rama-moringa:espejo", 0.58, -150, 0.52, -0.06)],
    "polvo-1kg-1": [("rama-moringa", 0.22, -52, 0.88, 0.16), ("rama-moringa:espejo", 0.26, -128, 0.76, -0.16)],
}


def escena_manual(portada: str, lista) -> Image.Image:
    base = cargar_portada(portada)
    x0, y0, w, h = cajas_grupo(base)
    eje = x0 + w / 2
    lienzo = Image.new("RGBA", base.size, (0, 0, 0, 0))
    for nombre, ay, angulo, largo, ax in lista:
        nombre, _, mod = nombre.partition(":")
        if not (ELEMENTOS / f"{nombre}.png").exists():
            continue
        el = Image.open(ELEMENTOS / f"{nombre}.png").convert("RGBA")
        eh = round(largo * h); ew = round(el.width * eh / el.height)
        agranda = eh > el.height * 1.3
        el = el.resize((ew, eh), Image.LANCZOS)
        if agranda:  # recortes chicos: se agrandan y se les devuelve algo de nitidez
            el = el.filter(ImageFilter.UnsharpMask(radius=1.2, percent=70, threshold=2))
        px, py = eje + ax * h, y0 + ay * h
        if nombre not in TALLOS:  # sin tallo: centrado en el punto, girado lo que diga el ángulo
            if mod == "espejo":
                el = el.transpose(Image.FLIP_LEFT_RIGHT)
            if angulo:
                el = el.rotate(-angulo, resample=Image.BICUBIC, expand=True)
            lienzo.paste(el, (round(px - el.width / 2), round(py - el.height / 2)), el)
            continue
        (bx, by), natural = TALLOS[nombre]
        if mod == "espejo":
            el = el.transpose(Image.FLIP_LEFT_RIGHT)
            bx, natural = 1 - bx, 180 - natural
        giro = natural - angulo  # PIL gira en sentido antihorario
        cx, cy = ew / 2, eh / 2
        vx, vy = bx * ew - cx, by * eh - cy
        r = np.radians(giro)
        rot = el.rotate(giro, resample=Image.BICUBIC, expand=True)
        nx = vx * np.cos(r) + vy * np.sin(r) + rot.width / 2
        ny = -vx * np.sin(r) + vy * np.cos(r) + rot.height / 2
        lienzo.paste(rot, (round(px - nx), round(py - ny)), rot)
    lienzo = suavizar_bordes(lienzo)
    lienzo.alpha_composite(base)
    return lienzo


# Hibiscus Complex: la composición sale de la ilustración de Victor
# (fotos-originales/collages-ml/hibiscus-ilustracion.jpg): hojas de té verde a la izquierda,
# flor y cáliz a la derecha, saliendo desde atrás del frasco. El frasco de esa imagen se ubicó a mano
# (es más grande que el rango que busca ubicar_frascos). Se suma el hexágono de zinc.
ILUSTRACIONES = {
    "hibiscus-1": ("hibiscus-ilustracion.jpg", "hibiscus-1.png", (704, 256, 615, 1370), 850,
                   [("hexagono-zn", 0.36, 0, 0.30, -0.44)]),
}


def escena_ilustracion(portada: str, archivo: str, frasco_png: str, caja, desde_y: int, extras) -> Image.Image:
    base = cargar_portada(portada)
    x0, y0, w, h = cajas_grupo(base)
    # Fondo blanco liso: lo que no es blanco es ingrediente, entero y opaco (la flor es rosa muy
    # pálido y con la transparencia por cercanía al blanco quedaba lavada).
    import cv2
    rgb = np.asarray(Image.open(ML / archivo).convert("RGB"))
    m = ((255 - rgb.astype(int)).max(2) > 10).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    m = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 400]).astype(np.uint8)
    m = cv2.erode(m, np.ones((3, 3), np.uint8))
    alfa = cv2.GaussianBlur((m * 255).astype(np.float32), (0, 0), 1.0)
    a = np.dstack([rgb, alfa.astype(np.uint8)])
    a[:desde_y, :, 3] = 0  # arriba solo estaba la tapa del frasco
    a[:, caja[0] - 4:caja[0] + caja[2] + 4, 3] = 0  # la columna del frasco: queda tapada por el nuevo
    capa = Image.fromarray(a)
    escala = h / caja[3]
    capa = capa.resize((round(capa.width * escala), round(capa.height * escala)), Image.LANCZOS)
    lienzo = Image.new("RGBA", base.size, (0, 0, 0, 0))
    dx = round(x0 + w / 2 - (caja[0] + caja[2] / 2) * escala)
    dy = round(y0 - caja[1] * escala)
    lienzo.paste(capa, (dx, dy), capa)
    for nombre, cy, _ang, alto, cx in extras:
        el = Image.open(ELEMENTOS / f"{nombre}.png").convert("RGBA")
        eh = round(alto * h); ew = round(el.width * eh / el.height)
        el = el.resize((ew, eh), Image.LANCZOS)
        lienzo.paste(el, (round(x0 + w / 2 + cx * h - ew / 2), round(y0 + cy * h - eh / 2)), el)
    lienzo = suavizar_bordes(lienzo)
    lienzo.alpha_composite(base)
    return lienzo


def cargar_portada(nombre: str) -> Image.Image:
    """La portada sin pérdida (fotos-originales/maestros, la deja fotos-producto.py)."""
    maestro = Path("fotos-originales/maestros") / f"{nombre}.png"
    if not maestro.exists():
        raise SystemExit(f"Falta {maestro}: correr antes scripts/fotos-producto.py")
    return Image.open(maestro).convert("RGBA")


def cajas_grupo(img: Image.Image):
    a = np.asarray(img)[..., 3] > 200
    ys, xs = np.nonzero(a.any(1))[0], np.nonzero(a.any(0))[0]
    return xs[0], ys[0], xs[-1] - xs[0], ys[-1] - ys[0]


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
    # La sombra del frasco que se saca queda gris sobre el piso: se borra antes de mover.
    x, y, w, h = cajas[1 - ref]
    Y, X = np.mgrid[0:arr.shape[0], 0:arr.shape[1]]
    rgb = arr[..., :3].astype(int)
    gris = (rgb.max(2) - rgb.min(2)) < 40
    arr[(X > x - 30) & (X < x + w + 30) & (Y > y + h - 70) & (Y < y + h + 40) & gris, 3] = 0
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
    base = cargar_portada(portada)
    col = Image.open(ML / collage)
    frasco = pote(frasco_png)
    cajas_c = ubicar_frascos(col, frasco, n)
    cajas_p = cajas_portada(base)
    if ref is None:  # todos los frascos: se alinea el grupo entero
        def grupo(c):
            x0 = min(b[0] for b in c); y0 = min(b[1] for b in c)
            return x0, y0, max(b[0] + b[2] for b in c) - x0, max(b[1] + b[3] for b in c) - y0
        cc, cp = grupo(cajas_c), grupo(cajas_p)
        if n == 1:  # un frasco en el collage: la escala sale del alto de un frasco de la portada
            cp = (cp[0], cajas_p[0][1], cp[2], cajas_p[0][3])
    else:
        cc, cp = cajas_c[ref], cajas_p[0]
    escala = cp[3] / cc[3]
    ajustes = dict(ajustes)
    subir = ajustes.pop("subir", 0)  # fracción del alto del frasco, para subir los ingredientes
    # achicar < 1: los ingredientes se achican alrededor del centro del frasco, para que entren en la
    # foto sin cortarse arriba o abajo.
    achicar = ajustes.pop("achicar", 1.0)
    espejo = ajustes.pop("espejo", False)
    capa = ingredientes(col, frasco, cajas_c, **ajustes)
    if espejo:
        capa = capa.transpose(Image.FLIP_LEFT_RIGHT)
        cc = (capa.width - cc[0] - cc[2], cc[1], cc[2], cc[3])
    if ref is not None and n > 1:
        capa = cerrar_hueco(capa, cajas_c, ref)
    capa = capa.resize((round(capa.width * escala * achicar), round(capa.height * escala * achicar)), Image.LANCZOS)
    # el centro del frasco del collage cae en el centro del frasco de la portada
    dy = round(cp[1] + cp[3] / 2 - (cc[1] + cc[3] / 2) * escala * achicar - subir * cp[3])
    escala = escala * achicar
    lienzo = Image.new("RGBA", base.size, (0, 0, 0, 0))
    centro_c = round((cc[0] + cc[2] / 2) * escala)
    if ref is None and n == 1 and len(cajas_p) > 1:
        # Collage de un frasco para una foto de varios: la mitad izquierda de los ingredientes va
        # detrás del primer frasco y la derecha detrás del último, así se ven a los costados.
        izq, der = cajas_p[0], cajas_p[-1]
        mitad_i = capa.crop((0, 0, centro_c, capa.height))
        mitad_d = capa.crop((centro_c, 0, capa.width, capa.height))
        lienzo.paste(mitad_i, (round(izq[0] + izq[2] / 2) - centro_c, dy), mitad_i)
        lienzo.paste(mitad_d, (round(der[0] + der[2] / 2), dy), mitad_d)
    else:
        dx = round(cp[0] + cp[2] / 2 - centro_c)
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
        guardar(img, SALIDA / f"{nombre}.webp")
        print(nombre)
    for portada, args in ILUSTRACIONES.items():
        if solo and not any(portada.startswith(x) for x in solo):
            continue
        img = escena_ilustracion(portada, *args)
        guardar(img, SALIDA / f"{portada.removesuffix('-1')}-escena.webp")
        print(portada)
    for portada, lista in MANUALES.items():
        if portada in ILUSTRACIONES:
            continue
        if solo and not any(portada.startswith(x) for x in solo):
            continue
        img = escena_manual(portada, lista)
        nombre = portada.removesuffix("-1") + "-escena"
        guardar(img, SALIDA / f"{nombre}.webp")
        print(nombre)


if __name__ == "__main__":
    main()
