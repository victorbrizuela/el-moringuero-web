/**
 * Mis pedidos, para el comprador. Entra con su correo y un código de 6 números que le llega al mail,
 * o directo a un pedido con el enlace del mail (número + llave). Ver servidor/acceso.js.
 *
 * GET → { disponible }
 * POST { accion: 'codigo', email } → manda el código si ese correo tiene pedidos. Responde igual en los dos casos.
 * POST { accion: 'entrar', email, codigo } → { sesion, email, pedidos }
 * POST { accion: 'pedidos' } con x-sesion → { email, pedidos }
 * POST { numero, llave } o { numero } con x-sesion → el pedido. Con { archivo } descarga una factura o un comprobante de ese pedido.
 * PUT con el archivo en el cuerpo, x-numero, content-type y x-llave o x-sesion → guarda el comprobante.
 */
import { base, deEmail, disponible, guardar, guardarArchivo, leer, leerArchivo, numeroValido, vistaComprador } from '../pedidos.js'
import { crearSesion, emailValido, leerSesion, llaveValida, normalizarEmail, nuevoCodigo, revisarCodigo } from '../acceso.js'
import { enviar } from '../aviso.js'
import { codigoAcceso, vendedorComprobante } from '../correos.js'
import { archivo, cuerpoBytes, cuerpoJson, json, noPermitido, sitio } from '../respuesta.js'

const NO_ESTA = 'No encontramos ese pedido. Entrá con tu correo para ver todos tus pedidos.'
const vista = (p) => vistaComprador(p)

/** El pedido, si quien pide tiene la llave de ese pedido o una sesión con el correo de la compra. */
async function autorizado(request, numero, llave) {
  const n = String(numero || '').trim().toUpperCase()
  if (!numeroValido(n)) return null
  const email = leerSesion(request.headers.get('x-sesion'))
  if (!llaveValida(n, llave) && !email) return null
  const p = await leer(n)
  if (!p) return null
  if (llaveValida(n, llave) || String(p.comprador?.email || '').toLowerCase() === email) return p
  return null
}

export default async function miPedido(request) {
  if (request.method === 'GET') return json({ disponible: disponible() })
  if (!disponible()) return json({ error: 'El seguimiento de pedidos todavía no está habilitado. Escribinos por WhatsApp.' }, 503)
  try {
    if (request.method === 'POST') {
      const cuerpo = await cuerpoJson(request)

      if (cuerpo.accion === 'codigo') {
        const email = normalizarEmail(cuerpo.email)
        if (!emailValido(email)) return json({ error: 'Revisá el correo.' }, 400)
        // Solo se manda a correos con pedidos, para que el formulario no sirva para mandar mails a cualquiera.
        if ((await deEmail(email)).length) {
          const codigo = await nuevoCodigo(base(), email)
          if (!codigo) return json({ error: 'Ya te mandamos varios códigos. Probá de nuevo en una hora.' }, 429)
          await enviar(codigoAcceso(codigo, sitio(request)), email)
        }
        return json({ ok: true })
      }

      if (cuerpo.accion === 'entrar') {
        const email = normalizarEmail(cuerpo.email)
        if (!emailValido(email) || !(await revisarCodigo(base(), email, String(cuerpo.codigo || '').trim()))) {
          return json({ error: 'El código no es correcto o ya venció. Pedí uno nuevo.' }, 401)
        }
        return json({ sesion: crearSesion(email), email, pedidos: (await deEmail(email)).map(vista) })
      }

      if (cuerpo.accion === 'pedidos') {
        const email = leerSesion(request.headers.get('x-sesion'))
        if (!email) return json({ error: 'Tu sesión venció. Entrá de nuevo con tu correo.' }, 401)
        return json({ email, pedidos: (await deEmail(email)).map(vista) })
      }

      const p = await autorizado(request, cuerpo.numero, cuerpo.llave)
      if (!p) return json({ error: NO_ESTA }, 404)
      if (cuerpo.archivo) {
        const propio = (p.archivos || []).some((x) => x.ruta === cuerpo.archivo)
        const a = propio ? await leerArchivo(cuerpo.archivo, p.numero) : null
        return a ? archivo(a.tipo, a.datos) : json({ error: 'No encontramos el archivo.' }, 404)
      }
      return json(vista(p))
    }
    if (request.method === 'PUT') {
      const p = await autorizado(request, request.headers.get('x-numero'), request.headers.get('x-llave'))
      if (!p) return json({ error: NO_ESTA }, 404)
      const datos = await cuerpoBytes(request, 4 * 1024 * 1024)
      let nombre = request.headers.get('x-nombre') || ''
      try { nombre = decodeURIComponent(nombre) } catch { /* queda como vino */ }
      const ruta = await guardarArchivo(p.numero, 'comprobante', String(request.headers.get('content-type') || '').split(';')[0], datos, nombre)
      if (!ruta) return json({ error: 'Subí una foto o un PDF de hasta 4 MB.' }, 400)
      const nuevo = await guardar(p, p.estado === 'esperando-transferencia' ? { estado: 'comprobante-recibido' } : {})
      await enviar(vendedorComprobante(p, sitio(request)))
      return json(vista(nuevo || p))
    }
    return noPermitido()
  } catch (e) {
    return e?.message === 'grande' ? json({ error: 'El archivo supera los 4 MB.' }, 413) : json({ error: 'No pudimos procesar el pedido. Probá de nuevo.' }, 500)
  }
}
