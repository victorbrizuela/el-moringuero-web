import { site } from '@/config/site'
import type { PaymentMethod } from '@/state/cart'

export const paymentLabels: Record<PaymentMethod, string> = {
  mercadopago: 'Mercado Pago',
  transferencia: 'Transferencia',
}

/** Precio final según el medio de pago. La transferencia tiene descuento; se redondea al peso. */
export function priceWith(price: number, method: PaymentMethod) {
  return method === 'transferencia' ? Math.round(price * (1 - site.payment.transferDiscount)) : price
}

export const transferDiscountText = `${Math.round(site.payment.transferDiscount * 100)} %`

/** Link de pago de Mercado Pago cargado para el producto, si hay. */
export function mercadoPagoLink(slug: string): string | null {
  return site.payment.mercadoPagoLinks[slug] || null
}
