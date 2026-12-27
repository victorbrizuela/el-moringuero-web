"""Prepara las fotos de producto para que todas se vean de la misma familia.

Uso:
    python3 scripts/fotos-producto.py fotos-originales/productos public/img/productos

Qué hace con cada foto:
  1. Saca el fondo. Las que ya vienen recortadas (con transparencia) se usan tal cual.
     A las de fondo blanco se lo quita rellenando desde los bordes, así el blanco
     de las etiquetas no se toca.
  2. Recorta hasta el borde real del producto y lo escala con la misma regla para
     todas: alto máximo 76 % del lienzo y ancho máximo 92 %. Un frasco solo queda
     siempre del mismo alto y los packs, del mismo ancho.
  3. Lo apoya sobre una misma línea de piso (92 % del alto), centrado. Arriba queda aire para la etiqueta "Más elegido".
  3b. Borra el aura clara de algunos recortes y el reflejo que traen pegado debajo del frasco.
  4. Le agrega una sombra suave de contacto debajo, para que no parezca flotando.
  5. Guarda un WebP cuadrado de 1200 px con fondo transparente y su versión de 600 px.
     El color de fondo lo pone el sitio (arena), así todas comparten el mismo.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

LADO = 1200
ALTO_MAX = 0.76
ANCHO_MAX = 0.92
PISO = 0.92
CHICA = 600
CASI_BLANCO = 30  # distancia al blanco puro para considerar un pixel como fondo


def quitar_fondo_blanco(img: Image.Image) -> Image.Image:
    """Devuelve la foto en RGBA con el fondo blanco conectado a los bordes transparente."""
    rgb = np.asarray(img.convert("RGB")).astype(np.int16)
    distancia = (255 - rgb).max(axis=2)
    marca = Image.fromarray(np.where(distancia <= CASI_BLANCO, 255, 0).astype(np.uint8)).copy()
    ancho, alto = marca.size
    semillas = [(x, 0) for x in range(0, ancho, 8)] + [(x, alto - 1) for x in range(0, ancho, 8)]
    semillas += [(0, y) for y in range(0, alto, 8)] + [(ancho - 1, y) for y in range(0, alto, 8)]
    for punto in semillas:
        if marca.getpixel(punto) == 255:
            ImageDraw.floodfill(marca, punto, 128)
    fondo = np.asarray(marca) == 128
    alfa = Image.fromarray(np.where(fondo, 0, 255).astype(np.uint8))
    # Borde suave: achica un pixel el recorte y lo difumina, para que no quede serrucho ni halo blanco.
    alfa = alfa.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    salida = img.convert("RGBA")
    salida.putalpha(alfa)
    return salida


def limpiar_halo(img: Image.Image) -> Image.Image:
    """Borra el resplandor blanco casi transparente que traen algunos recortes alrededor del frasco.

    Sobre fondo arena se veía como un aura clara. Solo toca pixeles semitransparentes y claros,
    nunca los opacos (las etiquetas blancas quedan como están).
    """
    rgba = np.asarray(img).copy()
    alfa = rgba[..., 3].astype(np.int16)
    claro = (255 - rgba[..., :3].astype(np.int16)).max(axis=2) <= 60
    rgba[..., 3] = np.where((alfa < 40) | ((alfa < 200) & claro), 0, alfa).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def limpiar_reflejo(img: Image.Image) -> Image.Image:
    """Saca el reflejo claro que algunas fotos traen pegado debajo del frasco.

    Solo mira la franja de abajo del producto (el 12 % inferior), donde nunca hay etiqueta,
    y borra los pixeles claros que tocan el fondo transparente.
    """
    rgba = np.asarray(img).astype(np.int16)
    alfa = rgba[..., 3]
    caja = Image.fromarray((alfa > 24).astype(np.uint8) * 255).getbbox()
    if not caja:
        return img
    _, y0, _, y1 = caja
    desde = int(y1 - (y1 - y0) * 0.12)
    claro = (255 - rgba[..., :3]).max(axis=2) <= 50
    en_franja = np.zeros(alfa.shape, bool)
    en_franja[desde:, :] = True
    camino = (alfa < 40) | (claro & en_franja)
    marca = Image.fromarray(np.where(camino, 255, 0).astype(np.uint8)).copy()
    ancho, alto = marca.size
    for x in range(0, ancho, 6):
        for y in (0, alto - 1):
            if marca.getpixel((x, y)) == 255:
                ImageDraw.floodfill(marca, (x, y), 128)
    for y in range(0, alto, 6):
        for x in (0, ancho - 1):
            if marca.getpixel((x, y)) == 255:
                ImageDraw.floodfill(marca, (x, y), 128)
    borrar = (np.asarray(marca) == 128) & en_franja
    if not borrar.any():
        return img
    nuevo = alfa.copy()
    nuevo[borrar] = 0
    capa = Image.fromarray(nuevo.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    salida = img.copy()
    salida.putalpha(Image.fromarray(np.minimum(np.asarray(capa), alfa).astype(np.uint8)))
    return salida


def sombra(alfa_producto: Image.Image, caja_en_lienzo) -> Image.Image:
    """Sombra de contacto: una elipse difuminada debajo de la base del producto."""
    x0, y0, x1, y1 = caja_en_lienzo
    a = np.asarray(alfa_producto)
    alto_obj = a.shape[0]
    franja = a[int(alto_obj * 0.95):, :] > 60
    columnas = np.where(franja.any(axis=0))[0]
    if len(columnas):
        izq, der = x0 + columnas.min(), x0 + columnas.max()
    else:
        izq, der = x0, x1
    ancho_base = max(der - izq, (x1 - x0) * 0.4)
    centro = (izq + der) / 2

    capa = Image.new("L", (LADO, LADO), 0)
    dibujo = ImageDraw.Draw(capa)
    semi_x = ancho_base * 0.62
    semi_y = LADO * 0.022
    dibujo.ellipse((centro - semi_x, y1 - semi_y, centro + semi_x, y1 + semi_y), fill=150)
    capa = capa.filter(ImageFilter.GaussianBlur(LADO * 0.016))

    tinte = Image.new("RGBA", (LADO, LADO), (60, 52, 30, 0))  # sombra cálida, no gris
    tinte.putalpha(capa)
    return tinte


MAESTROS = Path("fotos-originales/maestros")  # copia sin pérdida de cada portada (no va al repo)


def guardar(lienzo: Image.Image, destino: Path) -> None:
    """Guarda la foto en WebP de alta calidad (1200 y 600 px) y una copia PNG sin pérdida.

    Todo lo que se arma encima de una portada (las fotos con ingredientes) sale de esa copia PNG,
    nunca del WebP: si no, cada vuelta comprime de nuevo una imagen ya comprimida y la etiqueta
    pierde nitidez.
    """
    MAESTROS.mkdir(parents=True, exist_ok=True)
    lienzo.save(MAESTROS / f"{destino.stem}.png")
    lienzo.save(destino, "WEBP", quality=93, alpha_quality=100, method=6)
    chica = lienzo.resize((CHICA, CHICA), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=0.6, percent=60, threshold=2))
    chica.save(destino.with_name(f"{destino.stem}-{CHICA}.webp"), "WEBP", quality=92, alpha_quality=100, method=6)


def preparar(origen: Path, destino: Path):
    img = Image.open(origen)
    tiene_alfa = "A" in img.getbands() and img.getchannel("A").getextrema()[0] < 250
    img = img.convert("RGBA") if tiene_alfa else quitar_fondo_blanco(img)
    img = limpiar_reflejo(limpiar_halo(img))

    caja = img.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox() or (0, 0, *img.size)
    producto = img.crop(caja)
    ancho, alto = producto.size
    escala = min(LADO * ALTO_MAX / alto, LADO * ANCHO_MAX / ancho)
    producto = producto.resize((round(ancho * escala), round(alto * escala)), Image.LANCZOS)

    x = (LADO - producto.width) // 2
    y = round(LADO * PISO) - producto.height
    if producto.height < LADO * ALTO_MAX - 2:
        # Los que se achican para entrar a lo ancho (packs de 3) no se apoyan abajo: van centrados
        # a la misma altura que un pote solo, así no quedan hundidos.
        y = round(LADO * (PISO - ALTO_MAX / 2) - producto.height / 2)
    lienzo = sombra(producto.getchannel("A"), (x, y, x + producto.width, y + producto.height))
    lienzo.alpha_composite(producto, (x, y))

    destino.parent.mkdir(parents=True, exist_ok=True)
    guardar(lienzo, destino)
    return "recortada" if tiene_alfa else "fondo blanco quitado", producto.size


def main():
    origen, destino = Path(sys.argv[1]), Path(sys.argv[2])
    for foto in sorted(origen.glob("*.*")):
        if foto.suffix.lower() not in {".webp", ".png", ".jpg", ".jpeg"}:
            continue
        como, tam = preparar(foto, destino / (foto.stem + ".webp"))
        print(f"{foto.name:34} {como:22} -> {tam[0]}x{tam[1]}")


if __name__ == "__main__":
    main()
