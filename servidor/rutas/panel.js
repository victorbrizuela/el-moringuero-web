/**
 * Panel de pedidos para el vendedor. Se entra en dos pasos:
 * POST { clave }          → si la clave PANEL_CLAVE (10 caracteres o más) es correcta, manda un código al correo de pedidos
 * POST { clave, codigo }  → si el código es correcto, devuelve { sesion } (vale 12 horas)
 * Con la sesión:
 * POST { sesion } → lista de pedidos
 * POST { sesion, numero, estado?, seguimiento?, nota? } → actualiza un pedido
 * POST { sesion, archivo } → descarga un comprobante o una factura
 * POST { sesion, numero, quitar } → quita una factura del pedido
 * PUT  con el archivo en el cuerpo y los encabezados x-sesion, x-numero y content-type → adjunta la factura
 */
import { timingSafeEqual } from 'node:crypto'
import { ESTADOS, base, disponible, guardar, guardarArchivo, leer, leerArchivo, listar, quitarArchivo } from '../pedidos.js'
import { enviar } from '../aviso.js'
import { codigoPanel, compradorFactura } from '../correos.js'
import { CODIGO_PANEL, crearSesionPanel, nuevoCodigo, revisarCodigo, sesionPanelValida } from '../acceso.js'
import { archivo, cuerpoBytes, cuerpoJson, json, noPermitido, sitio } from '../respuesta.js'

const codificar = new TextEncoder()
function claveOk(clave) {
  const esperada = process.env.PANEL_CLAVE || ''
  if (esperada.length < 10 || typeof clave !== 'string') return false
  const a = codificar.encode(clave), b = codificar.encode(esperada)
  return a.length === b.length && timingSafeEqual(a, b)
}

async function rechazar(error = 'Clave incorrecta.') {
  await new Promise((r) => setTimeout(r, 800))
  return json({ error }, 401)
}

/** Primer paso (clave) y segundo paso (código al correo de pedidos). */
async function entrar(request, body) {
  if (!claveOk(body.clave)) return rechazar()
  const db = base()
  if (!db) return json({ error: SIN_BASE }, 503)
  if (body.codigo) {
    if (!(await revisarCodigo(db, CODIGO_PANEL, String(body.codigo).trim()))) return rechazar('El código no es correcto o ya venció.')
    return json({ sesion: crearSesionPanel() })
  }
  const codigo = await nuevoCodigo(db, CODIGO_PANEL)
  if (!codigo) return json({ error: 'Pediste muchos códigos. Probá de nuevo en una hora.' }, 429)
  if (!(await enviar(codigoPanel(codigo, sitio(request))))) return json({ error: 'No pudimos mandar el código.' }, 500)
  return json({ codigo: 'enviado' })
}
const SIN_BASE = 'Falta conectar la base de pedidos (clave secreta de Supabase).'

async function adjuntarFactura(request) {
  const p = await leer(String(request.headers.get('x-numero') || ''))
  if (!p) return json({ error: 'No encontramos ese pedido.' }, 404)
  try {
    const datos = await cuerpoBytes(request, 4 * 1024 * 1024)
    const ruta = await guardarArchivo(p.numero, 'factura', String(request.headers.get('content-type') || '').split(';')[0], datos)
    if (!ruta) return json({ error: 'Subí la factura en PDF o imagen, de hasta 4 MB.' }, 400)
    await enviar(compradorFactura(p, sitio(request)), p.comprador?.email)
    return json(await leer(p.numero))
  } catch (e) {
    return json({ error: e?.message === 'grande' ? 'La factura supera los 4 MB.' : 'No se pudo subir la factura.' }, e?.message === 'grande' ? 413 : 500)
  }
}

export default async function panel(request) {
  if (request.method === 'PUT') {
    if (!sesionPanelValida(request.headers.get('x-sesion'))) return rechazar('Volvé a entrar al panel.')
    if (!disponible()) return json({ error: SIN_BASE }, 503)
    return adjuntarFactura(request)
  }
  if (request.method !== 'POST') return noPermitido()
  const body = await cuerpoJson(request)
  if (body.clave !== undefined) return entrar(request, body)
  if (!sesionPanelValida(body.sesion)) return rechazar('Volvé a entrar al panel.')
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
