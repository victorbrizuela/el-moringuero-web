// Deja en scripts/.catalogo.json las fichas que se publican (slug, nombre, resumen y presentación).
// Lo usan sitemap.mjs y meta-por-pagina.mjs, así leen el catálogo real (con los packs x2) y no un texto.
// También deja api/_precios.json, que se sube al repositorio: un test controla que esté al día.
import { writeFileSync } from 'node:fs'
import { catalog, isPurchasable } from '../src/lib/catalog'
import { site } from '../src/config/site'

const fichas = catalog.map(({ slug, name, summary, presentation }) => ({ slug, name, summary, presentation }))
writeFileSync(new URL('./.catalogo.json', import.meta.url), JSON.stringify(fichas, null, 2))

// Precios para las funciones de pago (api/). El servidor cobra estos precios, no los que manda el navegador.
const precios = Object.fromEntries(catalog.filter(isPurchasable).map((p) => [p.slug, { nombre: p.name, precio: p.price }]))
writeFileSync(new URL('../api/_precios.json', import.meta.url), JSON.stringify({ descuentoTransferencia: site.payment.transferDiscount, productos: precios }, null, 2) + '\n')
console.log(`catálogo: ${fichas.length} fichas, ${Object.keys(precios).length} a la venta`)
