/**
 * Cotización de envío con Correo Argentino (API MiCorreo).
 * Documentación oficial: https://www.correoargentino.com.ar/MiCorreo/public/img/pag/apiMiCorreo.pdf
 * Variables: las de micorreo.js. El peso y la caja salen de los productos del pedido (src/config/envios.ts).
 *
 * GET  → { disponible } para que el sitio sepa si mostrar el cotizador.
 * POST { cp: "3300", items: [{ slug, cantidad }] } → { domicilio, sucursal } en pesos, o un error.
 */
import { config, cotizar, paquete } from '../micorreo.js'
import { cuerpoJson, json, noPermitido } from '../respuesta.js'

export default async function cotizarEnvio(request) {
  const c = config()
  if (request.method === 'GET') return json({ disponible: c.completa })
  if (request.method !== 'POST') return noPermitido()
  if (!c.completa) return json({ error: 'Cotizador sin configurar' }, 503)
  const body = await cuerpoJson(request)
  const cp = String(body.cp || '').trim()
  const items = (Array.isArray(body.items) ? body.items : []).slice(0, 30).map((i) => ({ slug: String(i?.slug || ''), cantidad: Math.min(50, Math.max(0, parseInt(i?.cantidad, 10) || 0)) }))
  if (!/^\d{4}$/.test(cp)) return json({ error: 'El código postal tiene 4 números' }, 400)
  if (!items.some((i) => i.cantidad > 0)) return json({ error: 'El pedido está vacío' }, 400)
  const tarifa = await cotizar(cp, paquete(items))
  if (!tarifa) return json({ error: 'No se pudo consultar a Correo Argentino' }, 502)
  return json(tarifa)
}
