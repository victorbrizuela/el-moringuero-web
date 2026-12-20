import type { CartLine } from '@/state/cart'

/**
 * Cotización de envío con Correo Argentino, a través de api/cotizar-envio.js (función de Vercel).
 * En GitHub Pages no corre, y mientras la función no tenga las credenciales cargadas el sitio no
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

/** Cuántos potes van en el paquete: los packs dicen en su presentación cuántos traen ("2 potes de 90"). */
export function packageUnits(lines: CartLine[]) {
  return lines.reduce((n, l) => {
    const potes = /(\d+)\s*potes?/i.exec(l.product.presentation)
    return n + l.quantity * (potes ? parseInt(potes[1], 10) : 1)
  }, 0)
}

export async function quoteShipping(cp: string, unidades: number): Promise<ShippingQuote | string> {
  try {
    const res = await fetch('/api/cotizar-envio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cp, unidades }),
    })
    const data = await res.json()
    if (!res.ok) return typeof data.error === 'string' ? data.error : 'No se pudo cotizar el envío'
    return data as ShippingQuote
  } catch {
    return 'No se pudo cotizar el envío'
  }
}
