"""Herramientas para trabajar con los collages de Mercado Libre (frasco con ingredientes sobre blanco).

ubicar_frascos: encuentra dónde está cada frasco comparando con su PNG recortado.
ingredientes: devuelve solo los ingredientes, sin fondo blanco, sin reflejo gris y sin los frascos.
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ML = Path("fotos-originales/collages-ml")
PRODUCTOS = Path("fotos-originales/productos")


def pote(nombre: str) -> Image.Image:
    p = Image.open(PRODUCTOS / nombre).convert("RGBA")
    return p.crop(p.getbbox())


def ubicar_frascos(collage: Image.Image, frasco: Image.Image, n: int = 1) -> list[tuple[int, int, int, int]]:
    """Cajas (x, y, ancho, alto) de los n frascos del collage, de izquierda a derecha."""
    if collage.mode in ("RGBA", "LA", "P"):
        blanco = Image.new("RGBA", collage.size, (255, 255, 255, 255))
        blanco.alpha_composite(collage.convert("RGBA"))
        collage = blanco
    C = np.asarray(collage.convert("RGB")).astype(np.float32)
    cajas: list[tuple[int, int, int, int]] = []
    for _ in range(n):
        mejor = None
        for h in range(300, 820, 3):
            w = round(frasco.width * h / frasco.height)
            if h > C.shape[0] or w > C.shape[1]:
                break
            Q = np.asarray(frasco.resize((w, h), Image.LANCZOS)).astype(np.float32)
            a = (Q[..., 3:] > 200).astype(np.float32)
            r = cv2.matchTemplate(C, Q[..., :3], cv2.TM_SQDIFF, mask=np.repeat(a, 3, 2)) / a.sum()
            for x0, _, w0, _ in cajas:
                r[:, max(0, x0 - w // 2):x0 + w0 // 2] = 1e9
            mn, _, loc, _ = cv2.minMaxLoc(r)
            if mejor is None or mn < mejor[0]:
                mejor = (mn, (loc[0], loc[1], w, h))
        cajas.append(mejor[1])
    return sorted(cajas)


def ingredientes(collage: Image.Image, frasco: Image.Image, cajas, umbral: float = 0.05, margen: int = 9) -> Image.Image:
    """Capa RGBA con los ingredientes del collage, sin fondo, sin reflejo del piso y sin los frascos."""
    if collage.mode in ("RGBA", "LA", "P"):  # algunos collages ya vienen recortados: se apoyan sobre blanco
        blanco = Image.new("RGBA", collage.size, (255, 255, 255, 255))
        blanco.alpha_composite(collage.convert("RGBA"))
        collage = blanco
    rgb = np.asarray(collage.convert("RGB")).astype(np.float32) / 255
    alpha = np.clip(((1 - rgb).max(2) - umbral) / 0.12, 0, 1)
    piso = max(y + h for _, y, _, h in cajas)
    sat = rgb.max(2) - rgb.min(2)
    Y = np.arange(rgb.shape[0])[:, None]
    alpha[(Y > piso - 40) & (sat < 0.12) & (rgb.mean(2) > 0.45)] = 0
    hueco = np.zeros(alpha.shape, np.uint8)
    for x, y, w, h in cajas:
        m = np.asarray(frasco.resize((w, h), Image.LANCZOS))[..., 3] > 20
        hueco[y:y + h, x:x + w] |= m.astype(np.uint8)
    alpha[cv2.dilate(hueco, np.ones((margen, margen), np.uint8)) > 0] = 0  # margen: el brillo que algunos traen alrededor
    a3 = np.maximum(alpha[..., None], 1e-3)
    color = np.clip((rgb - (1 - a3)) / a3, 0, 1)
    color[alpha == 0] = 0
    arr = np.dstack([color * 255, alpha * 255]).astype(np.uint8)
    k, lab, st, _ = cv2.connectedComponentsWithStats((alpha > 0.1).astype(np.uint8), 8)
    # Fuera: motas sueltas y sombras de contacto (manchas chatas y anchas pegadas al piso).
    def sombra(i):
        x, y, w, h, _ = st[i]
        return h < 40 and w > 3 * h and y + h > piso - 30
    arr[~np.isin(lab, [i for i in range(1, k) if st[i, 4] > 60 and not sombra(i)]), 3] = 0
    return Image.fromarray(arr, "RGBA")
