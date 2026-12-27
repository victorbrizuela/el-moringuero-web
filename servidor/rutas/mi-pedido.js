/**
 * Mis pedidos, para el comprador, sin cuenta: entra con el número de pedido y el correo con que compró.
 * GET → { disponible }
 * POST { numero, email } → el pedido (vista del comprador) o 404.
 * POST { numero, email, archivo } → descarga una factura o un comprobante de ese pedido.
 * PUT con el archivo en el cuerpo y los encabezados x-numero, x-email y content-type → guarda el comprobante.
 */
import { disponible, guardar, guardarArchivo, leer, leerArchivo, vistaComprador } from '../pedidos.js'
import { enviar } from '../aviso.js'
import { vendedorComprobante } from '../correos.js'
import { archivo, cuerpoBytes, cuerpoJson, json, noPermitido, sitio } from '../respuesta.js'

async function buscar(numero, email) {
  const p = await leer(String(numero || '').trim().toUpperCase())
  if (!p || String(p.comprador?.email || '').toLowerCase() !== String(email || '').trim().toLowerCase()) return null
  return p
}
const NO_ESTA = 'No encontramos un pedido con ese número y ese correo.'

export default async function miPedido(request) {
  if (request.method === 'GET') return json({ disponible: disponible() })
  if (!disponible()) return json({ error: 'El seguimiento de pedidos todavía no está habilitado. Escribinos por WhatsApp.' }, 503)
  try {
    if (request.method === 'POST') {
      const cuerpo = await cuerpoJson(request)
      const p = await buscar(cuerpo.numero, cuerpo.email)
      if (!p) return json({ error: NO_ESTA }, 404)
      if (cuerpo.archivo) {
        const propio = (p.archivos || []).some((x) => x.ruta === cuerpo.archivo)
        const a = propio ? await leerArchivo(cuerpo.archivo, p.numero) : null
        return a ? archivo(a.tipo, a.datos) : json({ error: 'No encontramos el archivo.' }, 404)
      }
      return json(vistaComprador(p))
    }
    if (request.method === 'PUT') {
      const p = await buscar(request.headers.get('x-numero'), request.headers.get('x-email'))
      if (!p) return json({ error: NO_ESTA }, 404)
      const datos = await cuerpoBytes(request, 4 * 1024 * 1024)
      let nombre = request.headers.get('x-nombre') || ''
      try { nombre = decodeURIComponent(nombre) } catch { /* queda como vino */ }
      const ruta = await guardarArchivo(p.numero, 'comprobante', String(request.headers.get('content-type') || '').split(';')[0], datos, nombre)
      if (!ruta) return json({ error: 'Subí una foto o un PDF de hasta 4 MB.' }, 400)
      const nuevo = await guardar(p, p.estado === 'esperando-transferencia' ? { estado: 'comprobante-recibido' } : {})
      await enviar(vendedorComprobante(p, sitio(request)))
      return json(vistaComprador(nuevo || p))
    }
    return noPermitido()
  } catch (e) {
    return e?.message === 'grande' ? json({ error: 'El archivo supera los 4 MB.' }, 413) : json({ error: 'No pudimos procesar el pedido. Probá de nuevo.' }, 500)
  }
}
