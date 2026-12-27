import type { CartLine } from '@/state/cart'

/**
 * Cotización de envío con Correo Argentino, a través de /api/cotizar-envio (servidor/rutas/cotizar-envio.js).
 * El servidor calcula el peso y la caja con los productos del pedido. En GitHub Pages no corre, y mientras la función no tenga las credenciales cargadas el sitio no
 * muestra el cotizador: el costo se coordina por WhatsApp como hasta ahora.
 */

export interface ShippingQuote {
  domicilio: number | null
  sucursal: number | null
}

export async function shippingAvailable(): Promise<boolean> {
  if (import.meta.env.VITE_ROUTER === 'hash') return false
  try {
    const res = await fetch('/api/cotizar-envio', { cache: 'no-store' })
    if (!res.ok) return false
    return Boolean((await res.json()).disponible)
  } catch {
    return false
  }
}

/** Clave del pedido para el envío: si cambia, la cotización anterior deja de valer. */
export function shippingKey(lines: CartLine[]) {
  return lines.map((l) => `${l.product.slug}:${l.quantity}`).join(',')
}

export async function quoteShipping(cp: string, lines: CartLine[]): Promise<ShippingQuote | string> {
  try {
    const res = await fetch('/api/cotizar-envio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cp, items: lines.map((l) => ({ slug: l.product.slug, cantidad: l.quantity })) }),
    })
    const data = await res.json()
    if (!res.ok) return typeof data.error === 'string' ? data.error : 'No se pudo cotizar el envío'
    return data as ShippingQuote
  } catch {
    return 'No se pudo cotizar el envío'
  }
}
