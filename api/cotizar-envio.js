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

const BASE = process.env.CORREO_AMBIENTE === 'test'
  ? 'https://apitest.correoargentino.com.ar/micorreo/v1'
  : 'https://api.correoargentino.com.ar/micorreo/v1'

function config() {
  const caja = (process.env.CORREO_CAJA || '').split(',').map((n) => parseInt(n, 10))
  const c = {
    usuario: process.env.CORREO_USUARIO || '',
    clave: process.env.CORREO_CLAVE || '',
    customerId: process.env.CORREO_CUSTOMER_ID || '',
    cpOrigen: process.env.CORREO_CP_ORIGEN || '',
    pesoUnidad: parseInt(process.env.CORREO_PESO_POR_UNIDAD || '', 10),
    caja,
  }
  c.completa = Boolean(c.usuario && c.clave && c.customerId && /^\d{4}$/.test(c.cpOrigen) && c.pesoUnidad > 0 && caja.length === 3 && caja.every((n) => n > 0 && n <= 150))
  return c
}

// El token dura un tiempo: se guarda mientras la función siga caliente.
let token = null
let vence = 0

async function pedirToken(c) {
  if (token && Date.now() < vence - 60_000) return token
  const r = await fetch(`${BASE}/token`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(`${c.usuario}:${c.clave}`).toString('base64') },
  })
  if (!r.ok) throw new Error('token')
  const data = await r.json()
  token = data.token
  const fecha = Date.parse(data.expires)
  vence = Number.isFinite(fecha) ? fecha : Date.now() + 10 * 60_000
  return token
}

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
  const gramos = Math.min(25000, Math.max(1, gramosPedido > 0 ? gramosPedido : unidades * c.pesoUnidad))
  const [alto, ancho, largo] = c.caja

  try {
    const t = await pedirToken(c)
    const r = await fetch(`${BASE}/rates`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: c.customerId,
        postalCodeOrigin: c.cpOrigen,
        postalCodeDestination: cp,
        dimensions: { weight: gramos, height: alto, width: ancho, length: largo },
      }),
    })
    if (!r.ok) {
      res.status(502).json({ error: 'Correo Argentino no respondió la cotización' })
      return
    }
    const data = await r.json()
    const rates = Array.isArray(data.rates) ? data.rates : []
    const precio = (tipo) => {
      const p = rates.filter((x) => x.deliveredType === tipo).map((x) => Number(x.price)).filter((n) => n > 0)
      return p.length ? Math.min(...p) : null
    }
    res.status(200).json({ domicilio: precio('D'), sucursal: precio('S') })
  } catch {
    res.status(502).json({ error: 'No se pudo consultar a Correo Argentino' })
  }
}

function safeJson(s) {
  try {
    return JSON.parse(s)
  } catch {
    return {}
  }
}
