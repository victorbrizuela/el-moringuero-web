import type { Faq } from './catalog'
export type { Faq }

export interface Review {
  text: string
  product: string
  /** Ficha del producto opinado */
  slug: string
  source: string
  /** Nombre y fecha tal como figuran en Mercado Libre. Sin estos datos la opinión no se muestra. */
  author?: string
  date?: string
}

export interface Article {
  kicker: string
  title: string
  lead: string
  image: string
  imageAlt: string
  /** Cada bloque puede citar la fuente de lo que afirma. */
  blocks: { title: string; text: string; source?: { label: string; url: string } }[]
}

export interface Ingredient {
  id: string
  name: string
  scientificName: string
  color: string
  whatItIs: string
  use: string
  /** Fuente de lo que dice el ingrediente, si hace falta citarla. */
  source?: { label: string; url: string }
  products: string[]
}

export interface Recipe {
  slug: string
  name: string
  /** Bebida o comida: ordena la página de recetas. */
  kind: 'bebida' | 'comida'
  /** Una o dos frases que cuentan la receta antes de los ingredientes. */
  intro: string
  /** Un consejo para que salga mejor. */
  tip?: string
  with: string
  time: string
  yields: string
  image: string | null
  /** Punto de la foto que queda a la vista cuando se recorta apaisada (object-position). Por defecto, abajo al centro. */
  imageFocus?: string
  ingredients: string[]
  steps: string[]
  pendingAmount: string | null
  product: string
}
