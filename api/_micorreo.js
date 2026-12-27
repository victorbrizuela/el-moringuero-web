/**
 * Conexión con la API de MiCorreo (Correo Argentino), compartida por el cotizador y la carga de envíos.
 *
 * Variables en Vercel (las da Correo Argentino al habilitar la API de MiCorreo):
 *   CORREO_USUARIO, CORREO_CLAVE    usuario y contraseña de la API
 *   CORREO_CUSTOMER_ID              customerId de la cuenta MiCorreo de la empresa
 *   CORREO_CP_ORIGEN                código postal desde donde se despacha
 *   CORREO_PESO_POR_UNIDAD          gramos de un pote ya embalado
 *   CORREO_CAJA                     medidas de la caja en cm, "alto,ancho,largo", por ejemplo "10,15,20"
 *   CORREO_AMBIENTE                 "test" para el ambiente de prueba; vacío para producción
 *
 * Con todo cargado, cada pedido con envío se carga solo en MiCorreo (POST /shipping/import).
 * El remitente sale del perfil de la cuenta. La etiqueta se imprime y se paga desde el panel de MiCorreo.
 */

export const BASE = process.env.CORREO_AMBIENTE === 'test'
  ? 'https://apitest.correoargentino.com.ar/micorreo/v1'
  : 'https://api.correoargentino.com.ar/micorreo/v1'

export function config() {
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

export async function pedirToken(c) {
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

/** Peso del paquete en gramos: potes del pedido por el peso de un pote embalado. */
export function gramosDelPedido(pedido, c) {
  const potes = pedido.lineas.reduce((n, l) => n + l.cantidad * (l.envases || 1), 0)
  return Math.min(25000, Math.max(1, potes * c.pesoUnidad))
}

/**
 * Carga el envío del pedido en MiCorreo. Devuelve true si quedó cargado.
 * Nunca tira error: si falla, el pedido sigue su curso y el envío se carga a mano.
 */
export async function importarEnvio(pedido) {
  const c = config()
  const e = pedido?.entrega
  if (!c.completa || !e || e.tipo !== 'envio' || !e.calle || !e.provincia) return false
  const [alto, ancho, largo] = c.caja
  try {
    const t = await pedirToken(c)
    const r = await fetch(`${BASE}/shipping/import`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: c.customerId,
        extOrderId: pedido.numero,
        orderNumber: pedido.numero,
        recipient: { name: pedido.comprador.nombre, email: pedido.comprador.email, cellPhone: pedido.comprador.telefono },
        shipping: {
          deliveryType: 'D',
          address: {
            streetName: e.calle,
            streetNumber: e.numero,
            floor: e.piso || undefined,
            apartment: e.depto || undefined,
            city: e.ciudad,
            provinceCode: e.provincia,
            postalCode: e.cp,
          },
          weight: gramosDelPedido(pedido, c),
          declaredValue: pedido.subtotal - pedido.descuento,
          height: alto,
          width: ancho,
          length: largo,
        },
      }),
    })
    return r.ok
  } catch {
    return false
  }
}
