import { products } from '@/data/products'
import { needs, formats } from '@/data/taxonomy'
import type { FormatId, NeedId, Product } from '@/types/catalog'

export const catalog = products

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function isPurchasable(p: Product) {
  return p.availability === 'available' && p.price !== null
}

export function featuredProducts(limit = 4) {
  return products.filter((p) => p.featured && isPurchasable(p)).slice(0, limit)
}

export function productsByNeed(need: NeedId) {
  return products.filter((p) => p.needs.includes(need))
}

export function relatedProducts(p: Product) {
  return p.related.map(getProduct).filter((x): x is Product => Boolean(x))
}

/** Precio por día, solo cuando hay precio y duración. */
export function pricePerDay(p: Product) {
  if (p.price === null || !p.daysSupply) return null
  return Math.round(p.price / p.daysSupply)
}

export function needName(id: NeedId) {
  return needs.find((n) => n.id === id)?.name ?? id
}

export function formatName(id: FormatId) {
  return formats.find((f) => f.id === id)?.name ?? id
}

/** Orden de la tienda: primero lo que se puede comprar, después sin stock, al final lo que viene. */
const ORDER = { available: 0, 'out-of-stock': 1, 'coming-soon': 2 } as const
export function sortForShop(list: Product[]) {
  return [...list].sort((a, b) => ORDER[a.availability] - ORDER[b.availability])
}
