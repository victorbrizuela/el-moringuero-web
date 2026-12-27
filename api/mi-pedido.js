/**
 * Mis pedidos, para el comprador, sin cuenta: entra con el número de pedido y el correo con que compró.
 * POST { numero, email } → el pedido (vista del comprador) o 404.
 * POST { numero, email, archivo } → descarga una factura de ese pedido.
 * PUT con el archivo en el cuerpo y los encabezados x-numero, x-email y content-type → guarda el comprobante.
 */
import { disponible, guardar, guardarArchivo, leer, leerArchivo, vistaComprador } from './_pedidos.js'
import { avisar } from './_aviso.js'
import { sinCache } from './_pedido.js'

export const config = { api: { bodyParser: false } }

const leerCuerpo = (req) => new Promise((ok, mal) => {
  const partes = []
  let total = 0
  req.on('data', (c) => { total += c.length; if (total > 4.2 * 1024 * 1024) { mal(new Error('grande')); req.destroy() } else partes.push(c) })
  req.on('end', () => ok(Buffer.concat(partes)))
  req.on('error', mal)
})

async function buscar(numero, email) {
  const p = await leer(String(numero || '').trim().toUpperCase())
  if (!p || String(p.comprador?.email || '').toLowerCase() !== String(email || '').trim().toLowerCase()) return null
  return p
}

export default async function handler(req, res) {
  sinCache(res)
  if (req.method === 'GET') {
    res.status(200).json({ disponible: disponible() })
    return
  }
  if (!disponible()) {
    res.status(503).json({ error: 'El seguimiento de pedidos todavía no está habilitado. Escribinos por WhatsApp.' })
    return
  }
  try {
    if (req.method === 'POST') {
      const cuerpo = JSON.parse((await leerCuerpo(req)).toString('utf8') || '{}')
      const p = await buscar(cuerpo.numero, cuerpo.email)
      if (!p) {
        res.status(404).json({ error: 'No encontramos un pedido con ese número y ese correo.' })
        return
      }
      if (cuerpo.archivo) {
        const a = (p.facturas || []).includes(cuerpo.archivo) ? await leerArchivo(cuerpo.archivo, p.numero) : null
        if (!a) {
          res.status(404).json({ error: 'No encontramos la factura.' })
          return
        }
        res.setHeader('Content-Type', a.tipo)
        res.status(200).send(a.datos)
        return
      }
      res.status(200).json(vistaComprador(p))
      return
    }
    if (req.method === 'PUT') {
      const p = await buscar(req.headers['x-numero'], req.headers['x-email'])
      if (!p) {
        res.status(404).json({ error: 'No encontramos un pedido con ese número y ese correo.' })
        return
      }
      const datos = await leerCuerpo(req)
      const archivo = await guardarArchivo(p.numero, 'comprobante', String(req.headers['content-type'] || '').split(';')[0], datos)
      if (!archivo) {
        res.status(400).json({ error: 'Subí una foto o un PDF de hasta 4 MB.' })
        return
      }
      const nuevo = await guardar(p, p.estado === 'esperando-transferencia' ? { estado: 'comprobante-recibido' } : {})
      await avisar(`Comprobante del pedido ${p.numero}`, `El comprador subió el comprobante del pedido ${p.numero}. Lo ves en el panel de pedidos.`)
      res.status(200).json(vistaComprador(nuevo || p))
      return
    }
    res.status(405).json({ error: 'Método no permitido' })
  } catch (e) {
    res.status(e?.message === 'grande' ? 413 : 500).json({ error: e?.message === 'grande' ? 'El archivo supera los 4 MB.' : 'No pudimos procesar el pedido. Probá de nuevo.' })
  }
}
