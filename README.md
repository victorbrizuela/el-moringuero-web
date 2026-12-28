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
scripts/fotos-producto.py     Recorta las fotos de producto, las pone a la misma escala y les agrega sombra
scripts/variantes.py    Genera las versiones chicas de las fotos
fotos-originales/       Fotos de producto sin tocar
```

### Fotos de producto

Todas las fotos de producto pasan por `scripts/fotos-producto.py`: se saca el fondo (las de fondo blanco se recortan solas), se escala el producto con la misma regla para todas (alto máximo 76 % y ancho máximo 86 % de un cuadrado de 1200 x 1200), se apoya sobre la misma línea de piso y se le agrega una sombra suave de contacto. Salen con fondo transparente, así el color lo pone el sitio: el marco `.marco-producto` es siempre arena. El script ya escribe la versión de 600 px.

Para sumar una foto nueva:

```bash
cp nueva-foto.webp fotos-originales/productos/
python3 scripts/fotos-producto.py fotos-originales/productos public/img/productos
```

y agregar la ruta en `images` del producto, en `src/data/products.ts`. La primera foto de la lista es la de la tarjeta.

### Datos que faltan

Un texto vacío o un número en `null` se muestra como "a confirmar". La lista completa está en [PENDIENTES.md](PENDIENTES.md). Antes de publicar, poner `showPending: false` en `src/config/site.ts`.

### Pedidos

No hay pago en línea. El cliente arma el pedido, elige transferencia (5 % de descuento) o Mercado Pago, y lo manda por WhatsApp con el detalle y el total. También hay un link a la tienda de Mercado Libre para quien prefiera comprar ahí.

## Pruebas

`npm test` revisa que el catálogo esté sano (slugs únicos, relacionados, ingredientes y fotos que existen), las cuentas del pedido (descuento por transferencia, potes para el envío, mensaje de WhatsApp) y las reglas de redacción de la marca: sin "Sin TACC", sin guiones largos, sin prometer que cura y sin hacer bandera del RNPA. Corre en GitHub antes de cada publicación en Pages.

## Publicación

El sitio se publica solo con cada cambio en `main`, en tres lugares:

- **Cloudflare Pages (principal):** proyecto `el-moringuero`, en https://el-moringuero.pages.dev y, cuando nic.ar delegue el dominio a los servidores de Cloudflare, en elmoringuero.com.ar. Corre `npm run build`, publica `dist/` y las rutas `/api/*` con `functions/api/[[ruta]].js`. Compatibilidad `nodejs_compat`. La rama `prueba-pagos` arma una vista previa aparte, para probar Mercado Pago con el token de prueba.
- **Vercel (respaldo):** https://el-moringuero-web.vercel.app, con `vercel.json` y las funciones de `api/`.
- **Dirección pública:** `direccion.json` (imagen para compartir, dirección canónica, sitemap y robots.txt). Con dominio propio se cambia ahí y nada más.
- **GitHub Pages:** https://victorbrizuela.github.io/el-moringuero-web/, con rutas con # (`npm run build:pages`) y sin funciones.

### Servidor

La lógica del servidor está una sola vez, en `servidor/`. Cada ruta de `servidor/rutas/` recibe un `Request` estándar y devuelve un `Response`, así sirve igual en Cloudflare (`functions/`) y en Vercel (`api/`, que solo la envuelve). Las claves se leen de `process.env` y se cargan en el panel del hosting, nunca en el repositorio, que es público.

| Ruta | Qué hace |
|---|---|
| `/api/crear-pago` | Crea el pago de Mercado Pago (Checkout Pro). La tarjeta se carga en la página de Mercado Pago. |
| `/api/mp-aviso` | Recibe el aviso de pago, lo confirma con la API de Mercado Pago, guarda el pedido, carga el envío y manda los correos. |
| `/api/crear-pedido` | Pedido por transferencia, con los datos de la cuenta y el correo al comprador. |
| `/api/datos-transferencia` | Alias, CBU, titular y banco. |
| `/api/cotizar-envio` | Cotiza con la API MiCorreo de Correo Argentino ([documentación](https://www.correoargentino.com.ar/MiCorreo/public/img/pag/apiMiCorreo.pdf)). |
| `/api/mi-pedido` | Mis pedidos: estado, comprobante y factura. |
| `/api/panel` | Panel del vendedor: clave `PANEL_CLAVE` y un código que llega a `PEDIDOS_EMAIL`; la sesión dura 12 horas. |

Los pedidos se guardan en Supabase (proyecto `el-moringuero`, aparte de Marcha), con acceso solo desde el servidor. Variables: ver `servidor/*.js` y `PENDIENTES.md`.

### Páginas por archivo

`scripts/meta-por-pagina.mjs` deja después del build un `dist/<ruta>.html` por página y por producto, con su título, descripción e imagen, para que al compartir un link se vea la página correcta. Las páginas que arma el navegador (checkout, pedido, Mis pedidos, panel) tienen su archivo con `noindex`. `public/_headers` pone las cabeceras de seguridad (incluida la política de contenido, CSP) y la caché larga en Cloudflare; en Vercel lo hace `vercel.json`.

Más adelante, las opiniones de Mercado Libre van del mismo modo, con sus claves en variables de entorno, nunca en el repositorio.

## Textos

Son suplementos dietarios. Los beneficios se escriben en positivo ("puede ayudar a", "ayuda", "mejora"), con fuente, y nunca se dice que curan o tratan una enfermedad. Sin "consultá a tu médico" pegado a un beneficio: la aclaración legal va aparte, en el pie. Nada de cierres de venta insistentes ni de dos puntos explicativos. El tono es cuidado y cálido, de marca, no de chat.
