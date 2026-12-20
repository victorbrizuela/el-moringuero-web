import { site } from '@/config/site'
import { formatPrice } from './format'
import type { CartLine, PaymentMethod } from '@/state/cart'
import { transferDiscountText } from './payment'

export function whatsappLink(text: string) {
  const base = site.whatsapp ? `https://wa.me/${site.whatsapp}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}

export function orderMessage(lines: CartLine[], total: number, payment: PaymentMethod, totalToPay: number, shipping?: string | null) {
  const items = lines.map((l) => `• ${l.quantity} x ${l.product.name} (${formatPrice(l.product.price ?? 0)})`).join('\n')
  const pay =
    payment === 'transferencia'
      ? `Pago por transferencia, con ${transferDiscountText} de descuento.\nTotal a transferir ${formatPrice(totalToPay)}. Les mando el comprobante por acá.`
      : `Pago con Mercado Pago.\nTotal ${formatPrice(totalToPay)}.`
  return `Hola, quiero hacer este pedido desde el sitio de El Moringuero.\n\n${items}\n\nSubtotal ${formatPrice(total)}\n${pay}${shipping ? `\n${shipping}` : ''}`
}
