# Datos pendientes

## Resumen: lo que falta de Victor

1. Datos para cobrar. Alias, CBU, titular y banco se cargan en Cloudflare, no en el código: Workers & Pages > el-moringuero > Settings > Variables and Secrets, con estos nombres exactos: `TRANSFERENCIA_ALIAS`, `TRANSFERENCIA_CBU`, `TRANSFERENCIA_TITULAR`, `TRANSFERENCIA_BANCO`, y después volver a publicar. El sitio los pide recién cuando alguien elige transferencia en su pedido (`servidor/rutas/datos-transferencia.js`). En GitHub Pages no se muestran: el pedido avisa que se envían por WhatsApp. Falta también el número de WhatsApp donde llegan pedidos y comprobantes (`src/config/site.ts`).
2. Links de pago de Mercado Pago, si se quieren por producto.
3. Opiniones reales: copiar 5 o 6 de Mercado Libre con nombre y fecha (o crear la credencial de desarrollador, ver "Mercado Libre").
4. Miligramos que faltan en las etiquetas (lista en "Por producto" e "Ingredientes").
5. Otras líneas: datos de Centella asiática + Vitamina C, Reishi y Melena de león (presentación, cantidad, miligramos, dosis, precio, foto) y la lista de tinturas madre que elaboran, para cargarlas. Hoy figuran como próximamente.
6. Fotos de producto que faltan: tinturas madre, reishi, melena de león y centella (hoy muestran la foto del ingrediente), y versiones más nítidas de Hibiscus Complex y Golden Mix comprimidos. Las de comprimidos de moringa, vitamina C, magnesio, citrato y cúrcuma ya se tomaron de la carpeta de Mercado Libre. El kit de 4 potes de esa carpeta dice "6 meses" y el Pack 4 meses del sitio tiene 3 potes: confirmar cuál es el pack que se vende.
7. Fotos propias en buena resolución, si se quieren volver a usar fotos del campo (ver "Fotos").
8. Dominio, Instagram y mail, si van a figurar.
9. Correo Argentino: credenciales de la API MiCorreo, código postal de despacho, peso de un pote embalado y medidas de la caja, para activar el cotizador de envío (ver "Envíos con Correo Argentino").

Lista completa de lo que falta confirmar. Los precios y el contacto son de ejemplo por ahora. En el sitio, cada uno aparece con una marca amarilla "a confirmar" mientras `showPending` esté en `true` (en `src/config/site.ts`).

## Datos de la marca (`src/config/site.ts`)

- Número de WhatsApp para recibir los pedidos (va a ser un chip nuevo; mientras tanto queda vacío).
- Zona de entrega y punto de retiro en Posadas.
- Instagram y mail, si van a figurar.
- Dominio (por ejemplo elmoringuero.com.ar). Con el dominio definido, poner la dirección completa en la imagen para compartir en redes (`og:image` de `index.html`).

## Textos

- Nosotros ya tiene historia (fuentes en FUENTES-NOSOTROS.md). Si quieren, fotos propias del campo y del equipo para reemplazar las de stock.
- Los precios cargados son de ejemplo.

## Por producto (`src/data/products.ts`)

**Golden Mix**
- Miligramos de cúrcuma, jengibre, moringa y pimienta por cápsula (la vitamina C por cápsula sale de 48 mg ÷ 3).

**Moringa + Vitamina C**
- Miligramos de moringa y de vitamina C por comprimido.

**Moringa + Vitamina C en cápsulas**
- Miligramos de moringa y de vitamina C por cápsula.

**Cúrcuma Plus**
- Los mg por cápsula están calculados como la mitad de los valores por porción de la auditoría.

**Magnesio natural con moringa**
- Dosis diaria y días que rinde.
- Miligramos de moringa y de magnesio por comprimido.

**Hibiscus Complex**
- Dosis diaria y días que rinde.
- Miligramos de cada ingrediente por comprimido.

**Polvo de moringa 1 kg**
- Valores por porción de 3 g (proteína, calcio, hierro, fibra).
- Confirmar que una porción de 3 g equivale a una cucharadita.

**Polvo de moringa 40 g**

**Moringa triturada**
- Cantidad por mate o por taza, y cuántas porciones rinde la caja.

**Golden Mix comprimidos**
- Miligramos de jengibre, moringa y pimienta negra por porción.

**Combo 3 meses**
- Con 2 a 3 cápsulas por día, el pote de Golden Mix del combo rinde de 30 a 45 días y la moringa 90. Definir si el combo lleva más Golden Mix o si cambia el nombre "3 meses".

**Tintura madre de moringa**
- Habilitación en trámite. Completar todos los datos y la foto cuando salga.

## Fotos

- Desde el 19/12 la portada, Nosotros, Aprendé y las bandas usan fotos de stock con licencia libre (Pexels y Unsplash), tratadas con el mismo color con `scripts/editorial.py`. Las únicas fotos propias que quedan son las de producto. Origen de cada una en CREDITOS-FOTOS.md.
- Las fotos propias del campo se sacaron del sitio (quedan en el historial del repo). Si se quieren volver a usar, hacen falta los originales en alta resolución (las que hay tienen 1200 px y se ven blandas y apagadas a pantalla completa).
- Fotos de producto en escena (el frasco en la cocina o en una mesa con luz natural): es lo que más subiría la calidad. Para una ficha se carga en `ambientImage` del producto.
- Fotos de producto nuevas, con luz pareja y sin flash: las actuales son de las publicaciones de Mercado Libre.
- Tintura madre (todavía no hay foto).

## Mercado Libre

- Opiniones: copiarlas tal cual de Mercado Libre, con nombre y fecha como figuran (`src/data/reviews.ts`). Sin esos datos la sección muestra solo el botón a la tienda.
- Traerlas solas por la API: hace falta crear una aplicación en el portal de desarrolladores de Mercado Libre con la cuenta de la tienda. El permiso vence a las pocas horas y el código para renovarlo es de un solo uso (cada renovación da uno nuevo que hay que guardar), así que un secreto fijo en GitHub no alcanza: conviene una función del servidor con almacenamiento propio, como la del cotizador de Correo Argentino. Fuente: developers.mercadolibre.com.co/en_us/authentication-and-authorization.

## Pagos

- Datos de la cuenta para transferir: alias, CBU, titular y banco (`src/config/site.ts`, `payment.transfer`). Mientras estén vacíos, el sitio muestra "a confirmar".
- Número de WhatsApp donde llegan los pedidos y los comprobantes (`site.whatsapp`).
- Links de pago de Mercado Pago, si se quieren por producto (`payment.mercadoPagoLinks`). Si no, se manda el link por WhatsApp con cada pedido.
- El descuento por transferencia está en 5 % (`payment.transferDiscount`).

## Botón de arrepentimiento

- La página `/arrepentimiento` ya está, con un formulario que arma el pedido y lo manda por WhatsApp (no guarda datos). Funciona apenas se cargue el número de WhatsApp.
- La Disposición 954/2025 de Defensa del Consumidor pide que el enlace esté "a simple vista, en lugar destacado y en el primer acceso", y que dentro de las 24 horas se le mande al comprador un código de trámite por el mismo medio. Hoy el enlace está en el pie de todas las páginas. Conviene que lo mire quien les lleve la parte legal: si piden que se vea sin bajar, se puede sumar arriba, junto al carrito.
- El código del trámite lo tienen que mandar ustedes a mano por WhatsApp (por ejemplo, la fecha y un número correlativo).

## Data Fiscal de ARCA

- ARCA pide que los sitios que venden muestren el logo del Formulario 960/D (Data Fiscal) en la página principal ([quiénes están obligados](https://www.arca.gob.ar/960/formulario-960/obligados.asp)). Se genera en ARCA con la clave fiscal de quien factura. El link del QR que da ARCA va en `site.dataFiscalUrl` y el logo aparece solo en el pie. Mientras falte, el pie muestra "a confirmar".

## Próximas etapas (pedidas por Victor, después de la portada)

- **Envíos con Correo Argentino:** el cotizador (`api/cotizar-envio.js`) y la carga automática de cada pedido con envío en MiCorreo (`servidor/micorreo.js`, al aprobarse el pago de Mercado Pago o al confirmar una transferencia) ya están hechos. Se activan cuando estén en Cloudflare `CORREO_USUARIO`, `CORREO_CLAVE`, `CORREO_CUSTOMER_ID` y `CORREO_CP_ORIGEN`. El peso del paquete y la caja salen de `src/config/envios.ts`: peso por envase según el formato (comprimidos y cápsulas 75 g, tintura 170 g, polvo de 1 kg 1100 g; un producto puede tener el suyo con `shippingGrams`), embalaje de 200 g más el 10 % del peso de los productos, y cuatro cajas que se eligen por peso (chica hasta 1 kg, mediana hasta 3 kg, grande hasta 8 kg, extra hasta 25 kg). Victor ajusta esos números ahí cuando quiera. La etiqueta se imprime y se paga desde el panel de MiCorreo (la API no la entrega). Falta de Victor: las credenciales de la API. `CORREO_PESO_POR_UNIDAD` y `CORREO_CAJA` ya no se usan.
- **Editor visual:** una sección donde se puedan cambiar textos, fotos y el orden de los bloques sin tocar código. No es prioridad.

## Ingredientes (sección "Qué tiene adentro" de cada ficha)

- Fotos de ingredientes: de stock con licencia libre (ver CREDITOS-FOTOS.md). Vitamina C, magnesio y zinc muestran un recuadro con su símbolo.
- Mg de magnesio elemental del Citrato de Magnesio y del Magnesio natural con moringa (para confirmar que es "fuente" de magnesio).
- Mg de vitamina C de Moringa + Vitamina C.
- Mg de zinc y de té verde del Hibiscus Complex.
- Mg de cúrcuma y de jengibre del Golden Mix en cápsulas.


## Base de pedidos (Supabase)
- Proyecto el-moringuero (gratis, aparte de Marcha). Tablas pedidos, pedido_eventos, pedido_archivos con RLS y bucket privado documentos.
- En Cloudflare: SUPABASE_SECRET_KEY (Supabase > Project Settings > API Keys > Secret keys) y PANEL_CLAVE (10 caracteres o más). Sin la clave secreta los pedidos no se guardan, pero el sitio sigue vendiendo.
- Etapa 2: cuentas de clientes y puntos. Etapa 3: factura electrónica de ARCA.


## Hosting en Cloudflare
- Proyecto Pages el-moringuero conectado a main (y vista previa de la rama prueba-pagos). Vercel queda de respaldo hasta que todo esté probado en Cloudflare.
- Dominio: zona elmoringuero.com.ar creada en Cloudflare. Falta delegarla en nic.ar a celeste.ns.cloudflare.com y phil.ns.cloudflare.com. Después, cargar SITE_URL=https://elmoringuero.com.ar.
- Tiempo de cálculo medido en Cloudflare: 2,1 ms la mitad de las llamadas y 3 ms el peor caso, contra 10 ms de límite gratis.

## Mercado Pago: Preferences y Orders
- El cobro usa Checkout Pro con la API de Preferences (`/checkout/preferences`). Mercado Pago ya ofrece Checkout Pro con la API de Orders (`POST /v1/orders`, `type: online`, `processing_mode: manual`, devuelve `checkout_url`). En la documentación de Orders que revisé el 27/12/2026 no figura una fecha de baja de Preferences, así que se mantiene hasta probar la compra completa. Para pasar a Orders falta confirmar en la documentación cómo se cargan las direcciones de vuelta y el aviso de pago (webhook) de una orden.

## Antes de vender de verdad
- Volver los precios reales (`site.payment.testPrice = null`).
- Reiniciar la numeración de pedidos para que el primer pedido real sea el 10001 (los de prueba consumen números): en Supabase, `select setval('public.pedido_numero', 10001, false);`.

## Puntos (después de las cuentas)
Regla de Victor (27 dic): 1 punto por cada $ 1.000 gastados; canjear un producto cuesta 10 puntos por cada $ 1.000 de su precio (un producto de $ 15.000 = 150 puntos). Es un 10 % de devolución.
- Los números van en un solo lugar de configuración (src/config).
- Puntos solo sobre productos, no sobre el envío.
- Se acreditan con el pago confirmado (Mercado Pago aprobado o transferencia marcada pagada en el panel).
- Se canjean por productos enteros. Sin vencimiento por ahora. Solo con la cuenta (correo con código).

## Campañas por mail (después de puntos)
Idea de Victor (27 dic): mandar mails a los clientes registrados, por ejemplo Halloween con un % de descuento.
- Casilla opcional y destildada "Quiero recibir novedades y descuentos" al comprar y en Mis pedidos; guardar la fecha del consentimiento.
- Sincronizar solo esos contactos a una lista de Brevo. Las campañas se diseñan y programan en Brevo, con baja en un clic.
- Cupones en el checkout (código, %, vigencia, uso único o no), administrables desde el panel.
- Antes de prometer un número, revisar en las condiciones oficiales de Brevo el límite del plan gratis para campañas.
