export type NeedId = 'energia' | 'digestion' | 'descanso' | 'cocinar'
export type FormatId = 'comprimidos' | 'capsulas' | 'polvo' | 'hoja' | 'tintura' | 'pack'
export type Availability = 'available' | 'out-of-stock' | 'coming-soon'

export interface Need {
  id: NeedId
  name: string
  description: string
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
  /** La primera foto es la que se usa en la tarjeta. Todas son cuadradas (ver scripts/normalizar-fotos.py). */
  images: string[]
  unit: string
  dailyDose: number | null
  daysSupply: number | null
  supplyText: string
  composition: CompositionRow[]
  servingText: string
  compositionNotes: string
  howToTake: string
  forWhom: string[]
  faq: Faq[]
  rnpa: string
  related: string[]
  /** Datos que faltan confirmar. Se listan en PENDIENTES.md y no se muestran como texto. */
  pending: string[]
}
