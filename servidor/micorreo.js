/**
 * Conexión con la API de MiCorreo (Correo Argentino), compartida por el cotizador y la carga de envíos.
 *
 * Variables del hosting (Vercel o Cloudflare) (las da Correo Argentino al habilitar la API de MiCorreo):
 *   CORREO_USUARIO, CORREO_CLAVE    usuario y contraseña de la API
 *   CORREO_CUSTOMER_ID              customerId de la cuenta MiCorreo de la empresa
 *   CORREO_CP_ORIGEN                código postal desde donde se despacha
 *   CORREO_AMBIENTE                 "test" para el ambiente de prueba; vacío para producción
 *
 * El peso del paquete y la caja salen de src/config/envios.ts (pesos por producto, embalaje y cajas).
 * Con todo cargado, cada pedido con envío se carga solo en MiCorreo (POST /shipping/import).
 * El remitente sale del perfil de la cuenta. La etiqueta se imprime y se paga desde el panel de MiCorreo.
 */
import catalogo from './precios.js'

// Se lee en cada llamada: en Cloudflare las variables no están disponibles al cargar el módulo.
export const base = () => (process.env.CORREO_AMBIENTE === 'test'
  ? 'https://apitest.correoargentino.com.ar/micorreo/v1'
  : 'https://api.correoargentino.com.ar/micorreo/v1')

export function config() {
  const c = {
    usuario: process.env.CORREO_USUARIO || '',
    clave: process.env.CORREO_CLAVE || '',
    customerId: process.env.CORREO_CUSTOMER_ID || '',
    cpOrigen: process.env.CORREO_CP_ORIGEN || '',
  }
  c.completa = Boolean(c.usuario && c.clave && c.customerId && /^\d{4}$/.test(c.cpOrigen))
  return c
}

/**
 * Paquete de unas líneas de pedido ({ slug, cantidad } o líneas armadas con gramos):
 * peso de los productos más el embalaje, y la caja que corresponde a ese peso.
 */
export function paquete(lineas) {
  const { embalaje, cajas } = catalogo.envio
  const productos = lineas.reduce((n, l) => n + (l.gramos ?? catalogo.productos[l.slug]?.gramos ?? 0) * (Number(l.cantidad) || 0), 0)
  const gramos = Math.min(25000, Math.max(1, Math.round(productos + embalaje.base + productos * embalaje.porcentaje)))
  const caja = cajas.find((k) => gramos <= k.hastaGramos) ?? cajas[cajas.length - 1]
  return { gramos, alto: caja.alto, ancho: caja.ancho, largo: caja.largo, caja: caja.nombre }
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


/** Cotiza con MiCorreo un paquete (ver paquete()). Devuelve { domicilio, sucursal } en pesos (null si no hay tarifa) o null si no se pudo. */
export async function cotizar(cp, p) {
  const c = config()
  if (!c.completa) return null
  try {
    const t = await pedirToken(c)
    const r = await fetch(`${base()}/rates`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: c.customerId,
        postalCodeOrigin: c.cpOrigen,
        postalCodeDestination: cp,
        dimensions: { weight: p.gramos, height: p.alto, width: p.ancho, length: p.largo },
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
  const tarifa = c.completa ? (await cotizar(cp, paquete(pedido.lineas)))?.domicilio : null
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
  const p = paquete(pedido.lineas)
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
          weight: p.gramos,
          declaredValue: pedido.subtotal - pedido.descuento,
          height: p.alto,
          width: p.ancho,
          length: p.largo,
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
