/**
 * Panel de pedidos para el vendedor. Pide la clave cargada en Vercel como PANEL_CLAVE (10 caracteres o más).
 * POST { clave } → lista de pedidos
 * POST { clave, numero, estado?, seguimiento?, nota? } → actualiza un pedido
 * POST { clave, archivo } → descarga un comprobante o una factura
 * PUT  con el archivo en el cuerpo y los encabezados x-clave, x-numero y content-type → adjunta la factura
 */
import { timingSafeEqual } from 'node:crypto'
import { ESTADOS, disponible, guardar, guardarArchivo, leer, leerArchivo, listar } from './_pedidos.js'
import { avisar } from './_aviso.js'
import { sinCache } from './_pedido.js'

function claveOk(clave) {
  const esperada = process.env.PANEL_CLAVE || ''
  if (esperada.length < 10 || typeof clave !== 'string') return false
  const a = Buffer.from(clave), b = Buffer.from(esperada)
  return a.length === b.length && timingSafeEqual(a, b)
}

const leerCuerpo = (req) => new Promise((ok, mal) => {
  const partes = []
  let total = 0
  req.on('data', (c) => { total += c.length; if (total > 4.2 * 1024 * 1024) { mal(new Error('grande')); req.destroy() } else partes.push(c) })
  req.on('end', () => ok(Buffer.concat(partes)))
  req.on('error', mal)
})

async function rechazar(res) {
  await new Promise((r) => setTimeout(r, 800))
  res.status(401).json({ error: 'Clave incorrecta.' })
}

export default async function handler(req, res) {
  sinCache(res)
  if (req.method === 'PUT') {
    if (!claveOk(String(req.headers['x-clave'] || ''))) return rechazar(res)
    if (!disponible()) return res.status(503).json({ error: 'Falta conectar la base de pedidos.' })
    const p = await leer(String(req.headers['x-numero'] || ''))
    if (!p) return res.status(404).json({ error: 'No encontramos ese pedido.' })
    try {
      const datos = await leerCuerpo(req)
      const ruta = await guardarArchivo(p.numero, 'factura', String(req.headers['content-type'] || '').split(';')[0], datos, req.headers['x-nombre'])
      if (!ruta) return res.status(400).json({ error: 'Subí la factura en PDF o imagen, de hasta 4 MB.' })
      const nuevo = await leer(p.numero)
      await avisar(
        `Tu factura del pedido ${p.numero}`,
        `Hola ${String(p.comprador?.nombre || '').split(' ')[0]}, ya está la factura de tu pedido ${p.numero}. La podés descargar en Mis pedidos, con tu número de pedido y este correo.`,
        p.comprador?.email,
      )
      return res.status(200).json(nuevo)
    } catch (e) {
      return res.status(e?.message === 'grande' ? 413 : 500).json({ error: 'No se pudo subir la factura.' })
    }
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' })
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  if (!claveOk(body.clave)) return rechazar(res)
  if (!disponible()) return res.status(503).json({ error: 'Falta conectar la base de pedidos (clave secreta de Supabase en Vercel).' })
  if (body.archivo) {
    const a = await leerArchivo(String(body.archivo))
    if (!a) return res.status(404).json({ error: 'No encontramos el archivo.' })
    res.setHeader('Content-Type', a.tipo)
    return res.status(200).send(a.datos)
  }
  if (body.numero) {
    const p = await leer(body.numero)
    if (!p) return res.status(404).json({ error: 'No encontramos ese pedido.' })
    const cambios = {}
    if (body.estado && ESTADOS[body.estado]) cambios.estado = body.estado
    if (typeof body.seguimiento === 'string') cambios.seguimiento = body.seguimiento.trim().slice(0, 60)
    if (typeof body.nota === 'string') cambios.notaInterna = body.nota.trim().slice(0, 500)
    return res.status(200).json(await guardar(p, cambios))
  }
  return res.status(200).json({ estados: ESTADOS, pedidos: await listar() })
}
