import type { CartLine, PaymentMethod } from '@/state/cart'

export interface Comprador { nombre: string; email: string; telefono: string; documento: string }
/** provincia es el código de una letra que usa MiCorreo (src/data/provincias.json). */
export type Entrega = { tipo: 'retiro' } | { tipo: 'envio'; calle: string; numero: string; piso: string; depto: string; ciudad: string; provincia: string; cp: string }

export interface PedidoTransferencia {
  numero: string
  llave: string
  retiro?: boolean
  total: number
  cuenta: { alias: string; cbu: string; titular: string; banco: string } | null
  resumen: string
}

/** Arma lo que se manda al servidor. Los precios no viajan: el servidor usa los suyos. */
function cuerpo(lines: CartLine[], comprador: Comprador, entrega: Entrega, pago: PaymentMethod) {
  return JSON.stringify({ items: lines.map((l) => ({ slug: l.product.slug, cantidad: l.quantity })), comprador, entrega, pago })
}

async function enviar<T>(url: string, body: string): Promise<T> {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }).catch(() => null)
  if (!r) throw new Error('No hay conexión. Probá de nuevo.')
  const data = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(data.error || 'No pudimos procesar el pedido. Probá de nuevo.')
  return data as T
}

/** Mercado Pago: devuelve el link de pago. */
export function crearPago(lines: CartLine[], comprador: Comprador, entrega: Entrega) {
  return enviar<{ url: string; numero: string; llave: string }>('/api/crear-pago', cuerpo(lines, comprador, entrega, 'mercadopago'))
}

/** Transferencia: devuelve el número de pedido y los datos de la cuenta. */
export function crearPedido(lines: CartLine[], comprador: Comprador, entrega: Entrega) {
  return enviar<PedidoTransferencia>('/api/crear-pedido', cuerpo(lines, comprador, entrega, 'transferencia'))
}

export const PEDIDO_KEY = 'el-moringuero:ultimo-pedido'
