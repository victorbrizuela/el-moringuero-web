/**
 * Panel de pedidos para el vendedor. Pide la clave PANEL_CLAVE (10 caracteres o más).
 * POST { clave } → lista de pedidos
 * POST { clave, numero, estado?, seguimiento?, nota? } → actualiza un pedido
 * POST { clave, archivo } → descarga un comprobante o una factura
 * POST { clave, numero, quitar } → quita una factura del pedido
 * PUT  con el archivo en el cuerpo y los encabezados x-clave, x-numero y content-type → adjunta la factura
 */
import { timingSafeEqual } from 'node:crypto'
import { ESTADOS, disponible, guardar, guardarArchivo, leer, leerArchivo, listar, quitarArchivo } from '../pedidos.js'
import { enviar } from '../aviso.js'
import { compradorFactura } from '../correos.js'
import { archivo, cuerpoBytes, cuerpoJson, json, noPermitido, sitio } from '../respuesta.js'

const codificar = new TextEncoder()
function claveOk(clave) {
  const esperada = process.env.PANEL_CLAVE || ''
  if (esperada.length < 10 || typeof clave !== 'string') return false
  const a = codificar.encode(clave), b = codificar.encode(esperada)
  return a.length === b.length && timingSafeEqual(a, b)
}

async function rechazar() {
  await new Promise((r) => setTimeout(r, 800))
  return json({ error: 'Clave incorrecta.' }, 401)
}
const SIN_BASE = 'Falta conectar la base de pedidos (clave secreta de Supabase).'

async function adjuntarFactura(request) {
  const p = await leer(String(request.headers.get('x-numero') || ''))
  if (!p) return json({ error: 'No encontramos ese pedido.' }, 404)
  try {
    const datos = await cuerpoBytes(request, 4 * 1024 * 1024)
    let nombre = request.headers.get('x-nombre') || ''
    try { nombre = decodeURIComponent(nombre) } catch { /* queda como vino */ }
    const ruta = await guardarArchivo(p.numero, 'factura', String(request.headers.get('content-type') || '').split(';')[0], datos, nombre)
    if (!ruta) return json({ error: 'Subí la factura en PDF o imagen, de hasta 4 MB.' }, 400)
    await enviar(compradorFactura(p, sitio(request)), p.comprador?.email)
    return json(await leer(p.numero))
  } catch (e) {
    return json({ error: e?.message === 'grande' ? 'La factura supera los 4 MB.' : 'No se pudo subir la factura.' }, e?.message === 'grande' ? 413 : 500)
  }
}

export default async function panel(request) {
  if (request.method === 'PUT') {
    if (!claveOk(String(request.headers.get('x-clave') || ''))) return rechazar()
    if (!disponible()) return json({ error: SIN_BASE }, 503)
    return adjuntarFactura(request)
  }
  if (request.method !== 'POST') return noPermitido()
  const body = await cuerpoJson(request)
  if (!claveOk(body.clave)) return rechazar()
  if (!disponible()) return json({ error: SIN_BASE }, 503)
  if (body.archivo) {
    const a = await leerArchivo(String(body.archivo))
    return a ? archivo(a.tipo, a.datos) : json({ error: 'No encontramos el archivo.' }, 404)
  }
  if (body.numero) {
    const p = await leer(body.numero)
    if (!p) return json({ error: 'No encontramos ese pedido.' }, 404)
    if (body.quitar) {
      const esFactura = (p.archivos || []).some((a) => a.ruta === body.quitar && a.tipo === 'factura')
      if (!esFactura || !(await quitarArchivo(p.numero, body.quitar))) return json({ error: 'No se pudo quitar la factura.' }, 400)
      return json(await leer(p.numero))
    }
    const cambios = {}
    if (body.estado && ESTADOS[body.estado]) cambios.estado = body.estado
    if (typeof body.seguimiento === 'string') cambios.seguimiento = body.seguimiento.trim().slice(0, 60)
    if (typeof body.nota === 'string') cambios.notaInterna = body.nota.trim().slice(0, 500)
    return json(await guardar(p, cambios))
  }
  return json({ estados: ESTADOS, pedidos: await listar() })
}
