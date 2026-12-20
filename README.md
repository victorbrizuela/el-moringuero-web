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

Publicado en GitHub Pages: https://victorbrizuela.github.io/el-moringuero-web/

Cada cambio que se sube a `main` se publica solo, con el flujo `.github/workflows/pages.yml` (usa `npm run build:pages`, con rutas con #).

### Vercel

El mismo repositorio sirve para Vercel sin tocar nada. Las dos publicaciones conviven: GitHub Pages sigue en su dirección, con rutas con #, y Vercel publica en la raíz de su dominio con rutas limpias (`/tienda`, `/producto/moringa-400`).

1. Entrar a vercel.com con la cuenta de GitHub y elegir **Add New > Project**.
2. Importar el repositorio `el-moringuero-web`. Si no aparece, darle permiso a Vercel sobre ese repositorio en la pantalla que abre GitHub.
3. Dejar todo como lo propone: Vercel lee `vercel.json` (framework Vite, `npm run build`, carpeta `dist`).
4. **Deploy.** Queda en una dirección del tipo `el-moringuero-web.vercel.app`, y se vuelve a publicar solo con cada cambio en `main`.
5. Dominio propio (opcional): en el proyecto, **Settings > Domains**, agregar el dominio y cargar en el proveedor del dominio los registros DNS que indica Vercel.

Cómo se separan las dos publicaciones:

- `npm run build` (Vercel): base `/` y rutas limpias. `vercel.json` manda todas las rutas a `index.html` para que la app las resuelva, y deja en caché por un año los archivos de `/assets/` y `/fonts/`. Antes del build, `scripts/sitemap.mjs` arma `sitemap.xml` y `robots.txt`. Después, `scripts/meta-por-pagina.mjs` deja una copia de `index.html` por página y por producto con su título, descripción e imagen, para que al compartir un link por WhatsApp o redes se vea la página correcta, y un `404.html` que muestra el sitio con su página de error.
- Imagen al compartir: la general es `public/og.jpg`. Cada producto con foto tiene la suya en `public/og/<slug>.jpg` (1200 x 630). Si se agrega un producto y no tiene imagen propia, usa la general.
- `npm run build:pages` (GitHub Pages): base relativa `./` y rutas con # (`.env.pages` define `VITE_ROUTER=hash`), porque Pages no reescribe rutas.

Las funciones de Vercel están en `api/`. Hoy hay una:

- `api/datos-transferencia.js` devuelve alias, CBU, titular y banco. El pedido la llama recién cuando alguien elige transferencia, así esos datos no quedan escritos en el repositorio ni en el código que baja el navegador. Se cargan en **Settings > Environment Variables** con los nombres `TRANSFERENCIA_ALIAS`, `TRANSFERENCIA_CBU`, `TRANSFERENCIA_TITULAR` y `TRANSFERENCIA_BANCO`, y después hay que volver a publicar (**Deployments > Redeploy**). En GitHub Pages no hay funciones: el pedido avisa que los datos se envían por WhatsApp.
- `api/cotizar-envio.js` cotiza el envío con la API MiCorreo de Correo Argentino ([documentación oficial](https://www.correoargentino.com.ar/MiCorreo/public/img/pag/apiMiCorreo.pdf)). El cotizador aparece en el pedido solo cuando están cargadas estas variables: `CORREO_USUARIO` y `CORREO_CLAVE` (las da Correo Argentino), `CORREO_CUSTOMER_ID` (el de la cuenta MiCorreo), `CORREO_CP_ORIGEN` (código postal de despacho), `CORREO_PESO_POR_UNIDAD` (gramos de un pote embalado) y `CORREO_CAJA` (alto, ancho y largo de la caja en cm, por ejemplo `10,15,20`). Con `CORREO_AMBIENTE=test` usa el ambiente de prueba. La cotización se muestra y se suma al mensaje de WhatsApp; el envío se cobra aparte.

Más adelante, las opiniones de Mercado Libre van del mismo modo, con sus claves en variables de entorno, nunca en el repositorio.

## Textos

Son suplementos dietarios. Los beneficios se escriben en positivo ("puede ayudar a", "ayuda", "mejora"), con fuente, y nunca se dice que curan o tratan una enfermedad. Sin "consultá a tu médico" pegado a un beneficio: la aclaración legal va aparte, en el pie. Nada de cierres de venta insistentes ni de dos puntos explicativos. El tono es cuidado y cálido, de marca, no de chat.
