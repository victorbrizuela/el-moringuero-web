/**
 * Cotización de envío con Correo Argentino (API MiCorreo).
 * Documentación oficial: https://www.correoargentino.com.ar/MiCorreo/public/img/pag/apiMiCorreo.pdf
 * Variables: las de micorreo.js.
 *
 * GET  → { disponible } para que el sitio sepa si mostrar el cotizador.
 * POST { cp: "3300", unidades: 3, gramos?: 450 } → { domicilio, sucursal } en pesos, o un error.
 */
import { config, cotizar } from '../micorreo.js'
import { cuerpoJson, json, noPermitido } from '../respuesta.js'

export default async function cotizarEnvio(request) {
  const c = config()
  if (request.method === 'GET') return json({ disponible: c.completa })
  if (request.method !== 'POST') return noPermitido()
  if (!c.completa) return json({ error: 'Cotizador sin configurar' }, 503)
  const body = await cuerpoJson(request)
  const cp = String(body.cp || '').trim()
  const unidades = parseInt(body.unidades, 10)
  if (!/^\d{4}$/.test(cp)) return json({ error: 'El código postal tiene 4 números' }, 400)
  if (!(unidades > 0 && unidades <= 50)) return json({ error: 'Cantidad inválida' }, 400)
  const gramosPedido = parseInt(body.gramos, 10)
  const tarifa = await cotizar(cp, gramosPedido > 0 ? gramosPedido : unidades * c.pesoUnidad)
  if (!tarifa) return json({ error: 'No se pudo consultar a Correo Argentino' }, 502)
  return json(tarifa)
}
