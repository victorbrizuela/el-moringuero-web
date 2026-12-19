# El Moringuero · sitio web

Sitio de El Moringuero, suplementos de moringa de cultivo propio en Misiones.
Hecho con Vite, React, TypeScript y Tailwind CSS (el mismo stack que Bounds Nutrition).

## Cómo se ve

Capturas del estado actual (el sitio todavía no está publicado).

![Portada](docs/capturas/inicio-escritorio-1.jpg)
![Los más elegidos](docs/capturas/inicio-escritorio-2.jpg)
![Somos productores](docs/capturas/inicio-escritorio-3.jpg)
![Formatos](docs/capturas/formatos-escritorio.jpg)
![La hoja](docs/capturas/hoja-escritorio.jpg)
![Tienda](docs/capturas/tienda-escritorio.jpg)
![Ficha de producto](docs/capturas/ficha-escritorio.jpg)
![En el celular](docs/capturas/celular.jpg)

Así se ve el link cuando se comparte por WhatsApp o redes (imagen `public/og.jpg`):

![Al compartir](docs/capturas/al-compartir.jpg)

### La portada, de arriba hacia abajo

1. Foto del campo a pantalla completa, con el título y una tarjeta del producto más elegido.
2. Cuatro razones (cultivo propio, secado a la sombra, RNE y RNPA, envíos).
3. Los más elegidos.
4. Somos productores.
5. Según lo que buscás (por objetivo).
6. Formatos: comprimidos, cápsulas, polvo y hoja, con sabor e ideal para.
7. Franja en movimiento.
8. Del campo al frasco, en cuatro pasos.
9. Qué aporta la hoja (sin cantidades hasta tener el análisis).
10. Opiniones reales de Mercado Libre.
11. Aprendé y recetas.
12. Cierre con ayuda para elegir por WhatsApp.

Referencias que se miraron para el armado: las fichas de Ritual (sellos debajo de la foto, composición en tabla), Seed (comparar opciones en una grilla) y Kuli Kuli, la marca de moringa más conocida en Estados Unidos (sabor, formas de uso y recetas).

## Cómo correrlo

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # build para Vercel o dominio propio (rutas /tienda, /producto/...)
npm run build:pages  # build para GitHub Pages (rutas con #, direcciones relativas)
```

## Cómo está armado

La regla es que cada cosa vive en un solo lugar. Para cambiar un precio no se toca un componente, y para cambiar un color no se toca una página.

```
src/
  config/site.ts        Datos de la marca: WhatsApp, Mercado Libre, RNE, medios de pago, modo revisión
  data/
    products.ts         Catálogo. Un objeto por producto (precio, fotos, composición, preguntas)
    taxonomy.ts         Objetivos (energía, digestión...) y formatos (comprimidos, cápsulas...)
    learn.ts            Nota "¿Qué es la moringa?", guía de ingredientes, recetas, preguntas
    reviews.ts          Opiniones de compradores
    formats-guide.ts    Guía de formatos y nutrientes de la hoja (sin cantidades)
  types/                Tipos de TypeScript de los datos. Si falta un campo, no compila
  lib/                  Lógica sin diseño: filtros del catálogo, precio por día, sellos, mensaje de WhatsApp, fotos responsivas
  state/cart.tsx        El pedido (se guarda en el navegador)
  styles/index.css      Sistema de diseño: colores, tipografías, botones, marcos de foto
  components/
    ui/                 Piezas base: foto de producto, títulos, acordeón, marca "a confirmar"
    layout/             Encabezado, pie, panel del pedido
    product/            Tarjeta, galería, tabla de composición, precio, barra de compra en celular, cómo comprar
    home/               Secciones de la portada
  pages/                Una por ruta: inicio, tienda, ficha, aprendé, nosotros, contacto
  router.tsx            Rutas
public/img/             Fotos ya normalizadas, cada una con su versión chica (-600) para celulares
public/og.jpg           Imagen que aparece al compartir el link
scripts/normalizar-fotos.py   Deja todas las fotos de producto cuadradas, centradas y del mismo tamaño
scripts/variantes.py    Genera las versiones chicas de las fotos
fotos-originales/       Fotos de producto sin tocar
```

### Fotos de producto

Todas las fotos de producto pasan por `scripts/normalizar-fotos.py`: se recorta el fondo sobrante, se escala el producto para que entre en el 80 % de un cuadrado de 1200 x 1200 y se centra. Así un frasco solo queda siempre con la misma altura y nada queda corrido. En el sitio se muestran siempre en el mismo marco cuadrado (`.marco-producto`), y el fondo blanco de la foto se funde con el color de la tarjeta.

Para sumar una foto nueva:

```bash
cp nueva-foto.webp fotos-originales/productos/
python3 scripts/normalizar-fotos.py fotos-originales/productos public/img/productos
python3 scripts/variantes.py public/img/productos
```

y agregar la ruta en `images` del producto, en `src/data/products.ts`. La primera foto de la lista es la de la tarjeta.

### Datos que faltan

Un texto vacío o un número en `null` se muestra como "a confirmar". La lista completa está en [PENDIENTES.md](PENDIENTES.md). Antes de publicar, poner `showPending: false` en `src/config/site.ts`.

### Pedidos

No hay pago en línea. El cliente arma el pedido y lo manda por WhatsApp con el detalle y el total. Para el resto del país, el sitio deriva a Mercado Libre.

## Publicación

Publicado en GitHub Pages: https://victorbrizuela.github.io/el-moringuero-web/

Cada cambio que se sube a `main` se publica solo, con el flujo `.github/workflows/pages.yml` (usa `npm run build:pages`, con rutas con #).

Más adelante se puede pasar a **Vercel** con dominio propio: importar el repositorio en Vercel, que usa `npm run build` y `vercel.json` para las rutas limpias.

## Textos

Son suplementos dietarios. En los textos se usa "acompaña", "aporta", "contribuye", y nunca "cura" ni "trata". Nada de cierres de venta insistentes.
