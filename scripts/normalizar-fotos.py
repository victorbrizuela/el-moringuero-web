"""Normaliza las fotos de producto para que todas midan lo mismo y queden centradas.

Uso:
    python3 scripts/normalizar-fotos.py fotos-originales/productos public/img/productos

Qué hace con cada foto:
  1. Recorta el fondo sobrante (transparente o blanco) hasta el borde real del producto.
  2. La escala para que entre en una caja de 80 % x 80 % del lienzo, sin deformarla.
     Así un frasco solo queda siempre con la misma altura, y los packs anchos
     quedan con el mismo ancho.
  3. La centra en un lienzo cuadrado de 1200 x 1200 px, con fondo blanco.
     En el sitio, el blanco se funde con el color de la tarjeta (mix-blend-mode).
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops

LADO = 1200
CAJA = 0.80  # fracción del lienzo que puede ocupar el producto
UMBRAL_BLANCO = 242


def borde_del_producto(img: Image.Image):
    if img.mode in ("RGBA", "LA"):
        alfa = img.getchannel("A").point(lambda v: 255 if v > 24 else 0)
        return alfa.getbbox()
    gris = img.convert("L")
    fondo = Image.new("L", gris.size, 255)
    dif = ImageChops.difference(gris, fondo).point(lambda v: 255 if v > 255 - UMBRAL_BLANCO else 0)
    return dif.getbbox()


def normalizar(origen: Path, destino: Path):
    img = Image.open(origen)
    img = img.convert("RGBA") if "A" in img.getbands() or img.mode == "P" else img.convert("RGB")
    caja = borde_del_producto(img) or (0, 0, *img.size)
    producto = img.crop(caja)
    ancho, alto = producto.size
    escala = min(LADO * CAJA / ancho, LADO * CAJA / alto)
    nuevo = (round(ancho * escala), round(alto * escala))
    producto = producto.resize(nuevo, Image.LANCZOS)
    lienzo = Image.new("RGB", (LADO, LADO), (255, 255, 255))
    x = (LADO - nuevo[0]) // 2
    y = (LADO - nuevo[1]) // 2
    if producto.mode == "RGBA":
        lienzo.paste(producto, (x, y), producto)
    else:
        lienzo.paste(producto, (x, y))
    destino.parent.mkdir(parents=True, exist_ok=True)
    lienzo.save(destino, "WEBP", quality=86, method=6)
    return caja, nuevo


def main():
    origen, destino = Path(sys.argv[1]), Path(sys.argv[2])
    for foto in sorted(origen.glob("*.*")):
        if foto.suffix.lower() not in {".webp", ".png", ".jpg", ".jpeg"}:
            continue
        caja, tam = normalizar(foto, destino / (foto.stem + ".webp"))
        print(f"{foto.name:38} recorte {caja} -> {tam[0]}x{tam[1]} en {LADO}x{LADO}")


if __name__ == "__main__":
    main()
