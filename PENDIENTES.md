# Datos pendientes

Lista de lo que falta confirmar. Los precios y el contacto son de ejemplo por ahora. En el sitio, cada uno aparece con una marca amarilla "a confirmar" mientras `showPending` esté en `true` (en `src/config/site.ts`).

## Datos de la marca (`src/config/site.ts`)

- Número de WhatsApp para recibir los pedidos (va a ser un chip nuevo; mientras tanto queda vacío).
- Link a la tienda de Mercado Libre.
- Zona de entrega y punto de retiro en Posadas.
- Instagram y mail, si van a figurar.
- Dominio (por ejemplo elmoringuero.com.ar). Con el dominio definido, poner la dirección completa en la imagen para compartir en redes (`og:image` de `index.html`).

## Textos

- Nosotros: la historia de la familia, quiénes son y cómo empezaron, y fotos del equipo trabajando.
- Confirmar que el cultivo es "sin agroquímicos" (lo dice la nota de Aprendé).
- Los precios cargados son de ejemplo.

## Por producto (`src/data/products.ts`)

**Golden Mix**
- Miligramos de cúrcuma, jengibre, moringa y pimienta por cápsula (la vitamina C por cápsula sale de 48 mg ÷ 3).

**Moringa + Vitamina C**
- Miligramos de moringa y de vitamina C por comprimido.
- RNPA de este producto (en la ficha de Mercado Libre está vacío).

**Moringa + Vitamina C en cápsulas**
- Miligramos de moringa y de vitamina C por cápsula.
- RNPA de este producto.

**Cúrcuma Plus**
- Los mg por cápsula están calculados como la mitad de los valores por porción de la auditoría.

**Magnesio natural con moringa**
- Dosis diaria y días que rinde.
- Miligramos de moringa y de magnesio por comprimido.
- RNPA de este producto.

**Hibiscus Complex**
- Dosis diaria y días que rinde.
- Miligramos de cada ingrediente por comprimido.
- RNPA de este producto.

**Polvo de moringa 1 kg**
- Valores por porción de 3 g (proteína, calcio, hierro, fibra).
- Confirmar que una porción de 3 g equivale a una cucharadita.

**Polvo de moringa 40 g**
- Confirmar que el RNPA es el mismo que el del paquete de 1 kg.

**Moringa triturada**
- Cantidad por mate o por taza, y cuántas porciones rinde la caja.

**Golden Mix comprimidos**
- Verificar el RNPA. En Mercado Libre figura el mismo que el de las cápsulas.
- Miligramos de jengibre, moringa y pimienta negra por porción.

**Combo 3 meses**
- Con 2 a 3 cápsulas por día, el pote de Golden Mix del combo rinde de 30 a 45 días y la moringa 90. Definir si el combo lleva más Golden Mix o si cambia el nombre "3 meses".

**Tintura madre de moringa**
- Habilitación en trámite. Completar todos los datos y la foto cuando salga.

## Fotos

- Foto de portada en más resolución (al menos 2400 px de ancho). La actual tiene 1200 px y en pantallas grandes se ve apenas blanda.
- Fotos de ambiente (el frasco en una escena del campo o de la cocina). Hay lugares preparados en la portada (franja debajo de los beneficios y nota de Aprendé) y en cada ficha ("Por qué elegirlo"). Para una ficha se carga en `ambientImage` del producto. Las fotos de producto de las grillas siguen limpias, sobre fondo blanco.
- Recetas sin foto: infusión de hoja y chipa verde.
- Tintura madre (todavía no hay foto).

## Mercado Libre

- Link a la tienda de Mercado Libre (`site.mercadoLibreUrl`). Mientras falte, los botones llevan a una búsqueda de la marca en Mercado Libre.
- Opiniones: copiarlas tal cual de Mercado Libre, con nombre y fecha como figuran (`src/data/reviews.ts`). Sin esos datos la sección no se muestra.

## Pagos

- Datos de la cuenta para transferir: alias, CBU, titular y banco (`src/config/site.ts`, `payment.transfer`). Mientras estén vacíos, el sitio muestra "a confirmar".
- Número de WhatsApp donde llegan los pedidos y los comprobantes (`site.whatsapp`).
- Links de pago de Mercado Pago, si se quieren por producto (`payment.mercadoPagoLinks`). Si no, se manda el link por WhatsApp con cada pedido.
- El descuento por transferencia está en 5 % (`payment.transferDiscount`).

## Próximas etapas (pedidas por Victor, después de la portada)

- **Envíos con Correo Argentino:** cotizar el envío real en el pedido con la cuenta de Correo Argentino de la empresa (sin Tiendanube ni Shopify), y si se puede, que el Correo genere la etiqueta. Necesita un servidor chico (función en Vercel) con las credenciales cargadas como variables de entorno; nunca en este repositorio, que es público. Datos que van a hacer falta: código postal de origen, peso y medidas de cada producto y de la caja, y las credenciales de la API de Correo Argentino. Revisar la documentación oficial de la API antes de armarlo.
- **Editor visual:** una sección donde se puedan cambiar textos, fotos y el orden de los bloques sin tocar código. No es prioridad.

## Ingredientes (sección "Qué tiene adentro" de cada ficha)

- Fotos de ingredientes: cúrcuma, jengibre, pimienta y té verde puestas (Wikimedia, ver CREDITOS-FOTOS.md). Falta el ibiscus.
- Mg de magnesio elemental del Citrato de Magnesio y del Magnesio natural con moringa (para confirmar que es "fuente" de magnesio).
- Mg de vitamina C de Moringa + Vitamina C.
- Mg de zinc y de té verde del Hibiscus Complex.
- Mg de cúrcuma y de jengibre del Golden Mix en cápsulas.
