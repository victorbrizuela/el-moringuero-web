/**
 * Panel de pedidos para el vendedor. Pide la clave cargada en Vercel como PANEL_CLAVE.
 * POST { clave } → lista de pedidos
 * POST { clave, numero, estado?, seguimiento?, nota? } → actualiza un pedido
 * POST { clave, archivo } → devuelve el comprobante
 */
import { timingSafeEqual } from 'node:crypto'
import { ESTADOS, disponible, guardar, leer, leerArchivo, listar } from './_pedidos.js'
import { sinCache } from './_pedido.js'

function claveOk(clave) {
  const esperada = process.env.PANEL_CLAVE || ''
  if (esperada.length < 10 || typeof clave !== 'string') return false
  const a = Buffer.from(clave), b = Buffer.from(esperada)
  return a.length === b.length && timingSafeEqual(a, b)
}

export default async function handler(req, res) {
  sinCache(res)
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método no permitido' })
    return
  }
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  if (!claveOk(body.clave)) {
    await new Promise((r) => setTimeout(r, 800))
    res.status(401).json({ error: 'Clave incorrecta.' })
    return
  }
  if (!disponible()) {
    res.status(503).json({ error: 'Falta conectar el almacenamiento de pedidos (Vercel > Storage > Blob).' })
    return
  }
  if (body.archivo) {
    const r = await leerArchivo(String(body.archivo))
    if (!r) {
      res.status(404).json({ error: 'No encontramos el archivo.' })
      return
    }
    res.setHeader('Content-Type', r.blob.contentType)
    res.status(200).send(Buffer.from(await new Response(r.stream).arrayBuffer()))
    return
  }
  if (body.numero) {
    const p = await leer(body.numero)
    if (!p) {
      res.status(404).json({ error: 'No encontramos ese pedido.' })
      return
    }
    const cambios = {}
    if (body.estado && ESTADOS[body.estado]) cambios.estado = body.estado
    if (typeof body.seguimiento === 'string') cambios.seguimiento = body.seguimiento.trim().slice(0, 60)
    if (typeof body.nota === 'string') cambios.notaInterna = body.nota.trim().slice(0, 500)
    res.status(200).json(await guardar(p, cambios))
    return
  }
  res.status(200).json({ estados: ESTADOS, pedidos: await listar() })
}
