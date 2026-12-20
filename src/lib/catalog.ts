import { products } from '@/data/products'
import { needs, formats, lines } from '@/data/taxonomy'
import { ingredients } from '@/data/ingredients'
import type { FormatId, LineId, NeedId, Product } from '@/types/catalog'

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

/** Línea de un producto, según sus ingredientes: hongos, con moringa, o el resto. */
export function lineOf(p: Product): LineId {
  if (p.ingredients.some((i) => i === 'reishi' || i === 'melena')) return 'hongos'
  if (p.ingredients.includes('moringa')) return 'moringa'
  return 'otras'
}

export function productsByLine(line: LineId) {
  return products.filter((p) => lineOf(p) === line)
}

export function lineName(id: LineId) {
  return lines.find((l) => l.id === id)?.name ?? id
}

/**
 * Fotos para mostrar. Si el producto todavía no tiene foto propia, se usa la foto de su primer ingrediente,
 * a sangre (fill), en lugar de un recuadro vacío.
 */
export function displayImages(p: Product): { images: string[]; fill: boolean } {
  if (p.images.length) return { images: p.images, fill: false }
  const photo = p.ingredients.map((id) => ingredients[id]?.image).find(Boolean)
  return { images: photo ? [photo] : [], fill: true }
}

export function relatedProducts(p: Product) {
  return p.related.map(getProduct).filter((x): x is Product => Boolean(x))
}

/** Precio por día, solo cuando hay precio y duración. Si la dosis es un rango, devuelve desde y hasta. */
export function pricePerDay(p: Product): { min: number; max: number } | null {
  if (p.price === null || !p.daysSupply) return null
  const max = Math.round(p.price / p.daysSupply)
  const min = p.daysSupplyMax ? Math.round(p.price / p.daysSupplyMax) : max
  return { min, max }
}

/** "3" o "2 a 3" */
export function doseText(p: Product) {
  if (!p.dailyDose) return null
  return p.dailyDoseMin ? `${p.dailyDoseMin} a ${p.dailyDose}` : String(p.dailyDose)
}

/** "60" o "60 a 90" */
export function supplyDaysText(p: Product) {
  if (!p.daysSupply) return null
  return p.daysSupplyMax ? `${p.daysSupply} a ${p.daysSupplyMax}` : String(p.daysSupply)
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
