import { site } from '@/config/site'
import { formatPrice } from './format'
import type { CartLine } from '@/state/cart'

export function whatsappLink(text: string) {
  const base = site.whatsapp ? `https://wa.me/${site.whatsapp}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}

export function orderMessage(lines: CartLine[], total: number) {
  const items = lines.map((l) => `• ${l.quantity} x ${l.product.name} (${formatPrice(l.product.price ?? 0)})`).join('\n')
  return `Hola, quiero hacer este pedido desde el sitio de El Moringuero:\n\n${items}\n\nTotal: ${formatPrice(total)}`
}
