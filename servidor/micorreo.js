/**
 * Conexión con la API de MiCorreo (Correo Argentino), compartida por el cotizador y la carga de envíos.
 *
 * Variables del hosting (Vercel o Cloudflare) (las da Correo Argentino al habilitar la API de MiCorreo):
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

// Se lee en cada llamada: en Cloudflare las variables no están disponibles al cargar el módulo.
export const base = () => (process.env.CORREO_AMBIENTE === 'test'
  ? 'https://apitest.correoargentino.com.ar/micorreo/v1'
  : 'https://api.correoargentino.com.ar/micorreo/v1')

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
  const r = await fetch(`${base()}/token`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + btoa(`${c.usuario}:${c.clave}`) },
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

/** Cotiza con MiCorreo. Devuelve { domicilio, sucursal } en pesos (null si no hay tarifa) o null si no se pudo. */
export async function cotizar(cp, gramos) {
  const c = config()
  if (!c.completa) return null
  const [alto, ancho, largo] = c.caja
  try {
    const t = await pedirToken(c)
    const r = await fetch(`${base()}/rates`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: c.customerId,
        postalCodeOrigin: c.cpOrigen,
        postalCodeDestination: cp,
        dimensions: { weight: Math.min(25000, Math.max(1, gramos)), height: alto, width: ancho, length: largo },
      }),
    })
    if (!r.ok) return null
    const data = await r.json()
    const rates = Array.isArray(data.rates) ? data.rates : []
    const precio = (tipo) => {
      const p = rates.filter((x) => x.deliveredType === tipo).map((x) => Number(x.price)).filter((n) => n > 0)
      return p.length ? Math.ceil(Math.min(...p)) : null
    }
    return { domicilio: precio('D'), sucursal: precio('S') }
  } catch {
    return null
  }
}

/** Pone en el pedido el costo del envío a domicilio cotizado con MiCorreo, o ENVIO_PRECIO si no hay cotización. */
export async function sumarEnvio(pedido) {
  if (pedido.entrega.tipo !== 'envio') return pedido
  const c = config()
  const cp = pedido.entrega.cp.replace(/\D/g, '').slice(0, 4)
  const tarifa = c.completa ? (await cotizar(cp, gramosDelPedido(pedido, c)))?.domicilio : null
  if (tarifa) {
    pedido.envio = tarifa
    pedido.total = pedido.subtotal - pedido.descuento + tarifa
  }
  return pedido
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
    const r = await fetch(`${base()}/shipping/import`, {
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
            floor: e.piso ? e.piso.slice(0, 3) : undefined,
            apartment: e.depto ? e.depto.slice(0, 3) : undefined,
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
    if (r.ok) return true
    // Mercado Pago puede avisar dos veces el mismo pago: si MiCorreo ya tiene la orden, está cargada.
    const error = await r.json().catch(() => ({}))
    return /ya fue importada/i.test(String(error.message || ''))
  } catch {
    return false
  }
}
