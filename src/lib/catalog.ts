import { products } from '@/data/products'
import { needs, formats, lines } from '@/data/taxonomy'
import { ingredients } from '@/data/ingredients'
import type { Faq, FormatId, LineId, NeedId, Product } from '@/types/catalog'
import { site } from '@/config/site'

/** Lo que se muestra en el sitio: todo menos lo cargado como oculto (cosmética y mascotas, por ahora). */
const precioDePrueba = site.payment.testPrice
export const catalog = products
  .filter((p) => !p.hidden)
  // Con precio de prueba, todo lo que está a la venta (también lo que todavía no tiene precio) sale a ese valor.
  .map((p) => (precioDePrueba !== null && p.availability === 'available' ? { ...p, price: precioDePrueba } : p))

export function getProduct(slug: string) {
  return catalog.find((p) => p.slug === slug)
}

export function isPurchasable(p: Product) {
  return p.availability === 'available' && p.price !== null
}

export function featuredProducts(limit = 4) {
  return catalog.filter((p) => p.featured && isPurchasable(p)).slice(0, limit)
}

export function productsByNeed(need: NeedId) {
  return catalog.filter((p) => p.needs.includes(need))
}

/** Línea de un producto, según sus ingredientes: hongos, con moringa, o el resto. */
export function lineOf(p: Product): LineId {
  if (p.ingredients.some((i) => i === 'reishi' || i === 'melena')) return 'hongos'
  if (p.ingredients.includes('moringa')) return 'moringa'
  return 'otras'
}

export function productsByLine(line: LineId) {
  return catalog.filter((p) => lineOf(p) === line)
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

const plural = (n: number, w: string) => (n === 1 ? w : w.endsWith('n') ? `${w.slice(0, -2)}ones` : `${w}s`)

/**
 * Preguntas de dosis que se arman solas a partir de la dosis y los envases:
 * cuánto dura el pote tomando 2 o 3 por día, y cómo conviene empezar.
 * Van antes de las preguntas propias del producto.
 */
export function doseFaq(p: Product): Faq[] {
  const c = p.containers
  if (!c || !p.dailyDose) return []
  const doses = p.dailyDoseMin ? [p.dailyDoseMin, p.dailyDose] : [p.dailyDose]
  const u = plural(c.units, p.unit)
  const out: Faq[] = []
  if (p.dailyDoseMin) {
    const one = doses.map((d) => `tomando ${d} por día dura ${Math.round(c.units / d)} días`)
    let a = `${c.count === 1 ? `El ${c.name}` : `Cada ${c.name}`} trae ${c.units} ${u}. ${cap(one[0])} y ${one[1].replace(' dura ', ', ')}.`
    if (c.count > 1) {
      const all = doses.map((d) => Math.round((c.units * c.count) / d))
      a += ` Los ${numero[c.count] ?? c.count} ${c.name}s rinden ${all[0]} días con ${doses[0]} por día y ${all[1]} días con ${doses[1]}.`
    }
    out.push({ q: `¿Cuánto dura el ${c.name}?`, a })
  }
  const top = p.dailyDose
  out.push({
    q: '¿Cómo conviene empezar?',
    a: top === 3 && p.dailyDoseMin === 2
      ? `Empezá con 1 ${p.unit} por día. Después pasá a 2 y, si querés, a 3.`
      : `Empezá con 1 ${p.unit} por día y subí de a poco hasta ${top}.`,
  })
  return out
}

const numero: Record<number, string> = { 2: 'dos', 3: 'tres', 4: 'cuatro' }
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

/** Todas las preguntas de la ficha: las de dosis primero. */
export function productFaq(p: Product): Faq[] {
  const dose = doseFaq(p)
  const start = dose.filter((f) => f.q === '¿Cómo conviene empezar?')
  const duration = [...dose.filter((f) => !start.includes(f)), ...p.faq.filter((f) => f.q.startsWith('¿Cuánto'))]
  return [...duration, ...start, ...p.faq.filter((f) => !duration.includes(f))]
}

export function needName(id: NeedId) {
  return needs.find((n) => n.id === id)?.name ?? id
}

export function formatName(id: FormatId) {
  return formats.find((f) => f.id === id)?.name ?? id
}

/**
 * Orden de la tienda: primero los productos sueltos y abajo los packs y combos.
 * Dentro de cada grupo, primero lo que se puede comprar, después sin stock, al final lo que viene.
 */
const ORDER = { available: 0, 'out-of-stock': 1, 'coming-soon': 2 } as const
export function sortForShop(list: Product[]) {
  const pack = (p: Product) => (p.format === 'pack' ? 1 : 0)
  return [...list].sort((a, b) => pack(a) - pack(b) || ORDER[a.availability] - ORDER[b.availability])
}
