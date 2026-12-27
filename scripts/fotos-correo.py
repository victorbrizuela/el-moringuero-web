"""Fotos chicas en JPG para los mails (Gmail y Outlook no muestran bien WebP ni transparencias).
Convierte cada foto numerada (img/productos/<nombre>-N-600.webp) en img/correo/productos/<nombre>-N.jpg sobre el fondo arena del sitio.
Uso: python3 scripts/fotos-correo.py"""
from pathlib import Path
from PIL import Image

raiz = Path(__file__).resolve().parent.parent
origen = raiz / 'public/img/productos'
destino = raiz / 'public/img/correo/productos'
destino.mkdir(parents=True, exist_ok=True)
ARENA = (247, 242, 220)
for f in sorted(origen.glob('*-[0-9]-600.webp')):
    slug = f.name[: -len('-600.webp')]
    im = Image.open(f).convert('RGBA')
    fondo = Image.new('RGBA', im.size, ARENA + (255,))
    fondo.alpha_composite(im)
    fondo.convert('RGB').resize((240, 240), Image.LANCZOS).save(destino / f'{slug}.jpg', quality=84, optimize=True, progressive=True)
    print(slug)
