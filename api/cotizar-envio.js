/**
 * Cotización de envío con Correo Argentino (API MiCorreo). Corre como función de Vercel.
 * Documentación oficial: https://www.correoargentino.com.ar/MiCorreo/public/img/pag/apiMiCorreo.pdf
 *
 * Las credenciales y los datos del paquete se cargan en Vercel > Settings > Environment Variables,
 * nunca en el repositorio (que es público):
 *   CORREO_USUARIO, CORREO_CLAVE    usuario y contraseña de la API (se piden a Correo Argentino)
 *   CORREO_CUSTOMER_ID              el customerId de la cuenta MiCorreo de la empresa
 *   CORREO_CP_ORIGEN                código postal desde donde se despacha
 *   CORREO_PESO_POR_UNIDAD          gramos de cada pote ya embalado (si el producto no trae su peso)
 *   CORREO_CAJA                     medidas de la caja en cm, "alto,ancho,largo", por ejemplo "10,15,20"
 *   CORREO_AMBIENTE                 "test" para el ambiente de prueba; vacío para producción
 *
 * GET  → { disponible: true|false } para que el sitio sepa si mostrar el cotizador.
 * POST { cp: "3300", unidades: 3, gramos?: 450 } → { domicilio, sucursal } en pesos, o un error.
 */

import { config, cotizar } from './_micorreo.js'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Robots-Tag', 'noindex')
  const c = config()

  if (req.method === 'GET') {
    res.status(200).json({ disponible: c.completa })
    return
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método no permitido' })
    return
  }
  if (!c.completa) {
    res.status(503).json({ error: 'Cotizador sin configurar' })
    return
  }

  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body || {}
  const cp = String(body.cp || '').trim()
  const unidades = parseInt(body.unidades, 10)
  if (!/^\d{4}$/.test(cp)) {
    res.status(400).json({ error: 'El código postal tiene 4 números' })
    return
  }
  if (!(unidades > 0 && unidades <= 50)) {
    res.status(400).json({ error: 'Cantidad inválida' })
    return
  }
  const gramosPedido = parseInt(body.gramos, 10)
  const gramos = gramosPedido > 0 ? gramosPedido : unidades * c.pesoUnidad
  const tarifa = await cotizar(cp, gramos)
  if (!tarifa) {
    res.status(502).json({ error: 'No se pudo consultar a Correo Argentino' })
    return
  }
  res.status(200).json(tarifa)
}

function safeJson(s) {
  try {
    return JSON.parse(s)
  } catch {
    return {}
  }
}
