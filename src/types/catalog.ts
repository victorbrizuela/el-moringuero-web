import type { IngredientId } from './ingredients'
export type NeedId = 'energia' | 'digestion' | 'descanso' | 'cocinar'
/** Línea de la tienda. No se carga a mano: sale de los ingredientes (ver lineOf en src/lib/catalog.ts). */
export type LineId = 'moringa' | 'otras' | 'hongos'
export type FormatId = 'comprimidos' | 'capsulas' | 'polvo' | 'hoja' | 'tintura' | 'pack' | 'cosmetica' | 'mascotas'
export type Availability = 'available' | 'out-of-stock' | 'coming-soon'

export interface Need {
  id: NeedId
  name: string
  description: string
}

export interface Line {
  id: LineId
  name: string
  description: string
  image: string
}

export interface Format {
  id: FormatId
  name: string
}

export interface CompositionRow {
  ingredient: string
  perUnit: string
  perServing: string
  perDay: string
}

export interface Faq {
  q: string
  a: string
}

export interface Product {
  slug: string
  name: string
  summary: string
  presentation: string
  format: FormatId
  needs: NeedId[]
  /** Precio en pesos. null = sin precio todavía. */
  price: number | null
  availability: Availability
  featured: boolean
  /** La primera foto es la que se usa en la tarjeta. Todas son cuadradas y con fondo transparente (ver scripts/fotos-producto.py). */
  images: string[]
  /** Foto de ambiente (el producto en una escena). Si falta, la ficha usa una foto del campo. */
  ambientImage?: string
  unit: string
  /** Cuántos envases trae y cuántas unidades tiene cada uno. Con esto la ficha arma la pregunta de cuánto dura el pote. */
  containers?: { count: number; units: number; name: 'pote' | 'frasco' }
  /** Peso con envase, en gramos, para el envío. Si falta, se usa el del formato (src/config/envios.ts) por la cantidad de envases. */
  shippingGrams?: number
  /** Dosis diaria. Si la dosis es un rango (por ejemplo 2 a 3), acá va la mayor y en dailyDoseMin la menor. */
  dailyDose: number | null
  dailyDoseMin?: number
  /** Días que rinde con dailyDose. Si hay rango, daysSupplyMax son los días con dailyDoseMin. */
  daysSupply: number | null
  daysSupplyMax?: number
  supplyText: string
  /** Ingredientes en el orden de la etiqueta. Cada uno se muestra en la ficha con su foto y qué aporta (src/data/ingredients.ts). */
  ingredients: IngredientId[]
  composition: CompositionRow[]
  servingText: string
  compositionNotes: string
  howToTake: string
  forWhom: string[]
  faq: Faq[]
  related: string[]
  /** Cargado pero sin mostrar en el sitio (líneas que todavía no salen: cosmética y mascotas). */
  hidden?: boolean
  /** Datos que faltan confirmar. Se listan en PENDIENTES.md y no se muestran como texto. */
  pending: string[]
}
