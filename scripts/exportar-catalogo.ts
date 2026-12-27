// Deja en scripts/.catalogo.json las fichas que se publican (slug, nombre, resumen y presentación).
// Lo usan sitemap.mjs y meta-por-pagina.mjs, así leen el catálogo real (con los packs x2) y no un texto.
// También deja servidor/precios.js y servidor/provincias.js, que se suben al repositorio: un test controla que estén al día.
import { readFileSync, writeFileSync } from 'node:fs'
import { catalog, isPurchasable } from '../src/lib/catalog'
import { site } from '../src/config/site'
import { envios } from '../src/config/envios'

const fichas = catalog.map(({ slug, name, summary, presentation }) => ({ slug, name, summary, presentation }))
writeFileSync(new URL('./.catalogo.json', import.meta.url), JSON.stringify(fichas, null, 2))

// Precios para el servidor (servidor/). El servidor cobra estos precios, no los que manda el navegador.
// envases: cuántos potes van en la caja, para calcular el peso del envío en MiCorreo.
const envases = (p: (typeof catalog)[number]) => p.containers?.count ?? Number(/(\d+)\s*(potes?|frascos?)/i.exec(p.presentation)?.[1] ?? 1)
// gramos: peso de una unidad de la ficha con sus envases, para el envío (src/config/envios.ts).
const gramos = (p: (typeof catalog)[number]) => p.shippingGrams ?? envios.pesoPorEnvase[p.format] * envases(p)
const precios = Object.fromEntries(catalog.filter(isPurchasable).map((p) => [p.slug, { nombre: p.name, precio: p.price, envases: envases(p), gramos: gramos(p) }]))
const AVISO = '// Generado por scripts/exportar-catalogo.ts al compilar. No editar a mano.\n'
writeFileSync(new URL('../servidor/precios.js', import.meta.url), `${AVISO}export default ${JSON.stringify({ descuentoTransferencia: site.payment.transferDiscount, productos: precios, envio: { embalaje: envios.embalaje, cajas: envios.cajas } }, null, 2)}\n`)
console.log(`catálogo: ${fichas.length} fichas, ${Object.keys(precios).length} a la venta`)

// Las provincias con el código que usa MiCorreo: el formulario y el servidor leen la misma lista.
const provincias = readFileSync(new URL('../src/data/provincias.json', import.meta.url), 'utf8').trim()
writeFileSync(new URL('../servidor/provincias.js', import.meta.url), `${AVISO}export default ${provincias}\n`)
