"""Les da a los frascos sin editar la misma luz que los editados (Moringa 400, Golden Mix, Cúrcuma Plus).

Uso:
    python3 scripts/igualar-frascos.py

Los editados muestran el vidrio ámbar con luz por los costados; los otros salen casi negros.
Como todos los frascos son del mismo molde, el script copia el vidrio del frasco de Moringa 400
(fotos-originales/productos/moringa-400-1.png) sobre el vidrio oscuro de cada uno, punto por punto
según su posición dentro del frasco. La etiqueta y la tapa no se tocan, salvo un poco más de brillo.
Lee fotos-originales/sin-editar y deja el PNG en fotos-originales/productos.
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter

ORIGEN = Path("fotos-originales/sin-editar")
DESTINO = Path("fotos-originales/productos")
MODELO = DESTINO / "moringa-400-1.png"
FRASCOS = ["moringa-magnesio-1.png", "hibiscus-1.webp", "golden-mix-comprimidos-1.webp", "citrato-magnesio-1.png"]


def caja(a: np.ndarray):
    m = a[..., 3] > 200
    ys, xs = np.nonzero(m.any(1))[0], np.nonzero(m.any(0))[0]
    return xs[0], ys[0], xs[-1], ys[-1]


def vidrio_modelo(a: np.ndarray) -> np.ndarray:
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return (a[..., 3] > 200) & (r > g * 1.08) & (g > b) & ((r + g + b) / 3 < 150)


def igualar(t: np.ndarray, modelo: np.ndarray) -> np.ndarray:
    mb, tb = caja(modelo), caja(t)
    H, W = t.shape[:2]
    ys, xs = np.mgrid[0:H, 0:W]
    u = (xs - tb[0]) / (tb[2] - tb[0])
    v = (ys - tb[1]) / (tb[3] - tb[1])
    mh, mw = modelo.shape[:2]
    sx = np.clip(np.round(mb[0] + u * (mb[2] - mb[0])), 0, mw - 1).astype(int)
    sy = np.clip(np.round(mb[1] + v * (mb[3] - mb[1])), 0, mh - 1).astype(int)
    S = modelo[sy, sx]
    # El vidrio del modelo, sin motas: un desenfoque medio que respeta los bordes de luz.
    Sl = cv2.medianBlur(S[..., :3].astype(np.uint8), 9).astype(np.float32)
    lum = t[..., :3].mean(2)
    sat = t[..., :3].max(2) - t[..., :3].min(2)
    opaco = t[..., 3] > 200
    oscuro = opaco & (lum < 75) & (sat < 70)
    # Solo el vidrio: las zonas oscuras grandes y seguidas (arriba y abajo de la etiqueta). Las letras
    # negras de la etiqueta son manchas chicas y sueltas, y quedan como están; si no, se les copiaba
    # encima lo que el modelo tiene en ese lugar (su propia etiqueta).
    k, lab, st, _ = cv2.connectedComponentsWithStats(oscuro.astype(np.uint8), 8)
    grandes = [i for i in range(1, k) if st[i, 4] > 0.02 * opaco.sum()]
    oscuro = np.isin(lab, grandes)
    # Y nunca dentro de la etiqueta: las filas donde casi todo el ancho es claro.
    filas = [(lum[y][opaco[y]] > 60).mean() if opaco[y].sum() > 50 else 0 for y in range(H)]
    en = np.array(filas) > 0.6
    mejor, ini = (0, 0), None
    for y in range(H + 1):
        if y < H and en[y]:
            ini = y if ini is None else ini
        elif ini is not None:
            mejor = max(mejor, (ini, y), key=lambda r: r[1] - r[0]); ini = None
    oscuro[max(0, mejor[0] - 4):mejor[1] + 4] = False
    # El vidrio del modelo tiene motas oscuras sueltas (reflejos, polvo de la foto): se cierran para
    # que esos puntos también tomen el vidrio y no queden negros, como gotas.
    vm = cv2.morphologyEx(vidrio_modelo(modelo).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    km, labm, stm, _ = cv2.connectedComponentsWithStats(vm, 8)  # sin las letras de la etiqueta del modelo
    vm = np.isin(labm, [i for i in range(1, km) if stm[i, 4] > 0.02 * (modelo[..., 3] > 200).sum()])
    m = (oscuro & vm[sy, sx]).astype(np.float32)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5))).astype(np.float32) / 255 * oscuro
    o = t.copy()
    o[..., :3] = o[..., :3] * (1 - m[..., None]) + (Sl * 0.9 + t[..., :3] * 0.1) * m[..., None]
    return o


def main() -> None:
    modelo = np.asarray(Image.open(MODELO).convert("RGBA")).astype(np.float32)
    for nombre in FRASCOS:
        t = np.asarray(Image.open(ORIGEN / nombre).convert("RGBA")).astype(np.float32)
        salida = DESTINO / (Path(nombre).stem + ".png")
        Image.fromarray(igualar(t, modelo).astype(np.uint8), "RGBA").save(salida)
        print(salida)


if __name__ == "__main__":
    main()
