export type IngredientId =
  | 'moringa'
  | 'curcuma'
  | 'pimienta'
  | 'jengibre'
  | 'vitamina-c'
  | 'magnesio'
  | 'zinc'
  | 'te-verde'
  | 'ibiscus'
  | 'centella'
  | 'reishi'
  | 'melena'
  | 'vitamina-b6'
  | 'graviola'
  | 'carqueja'
  | 'frambuesa'
  | 'pasionaria'
  | 'ortiga'
  | 'yacon'

/** De dónde sale cada afirmación. La cita va en el idioma original, tal como está en la fuente. */
export interface IngredientSource {
  /** Nombre corto que se muestra en el sitio. */
  label: string
  url: string
  /** Pasaje textual que respalda el punto. No se muestra en el sitio; está para poder revisarlo. */
  quote: string
}

export interface IngredientPoint {
  title: string
  text: string
  source: IngredientSource
}

export interface Ingredient {
  id: IngredientId
  name: string
  /** Nombre científico o aclaración de qué es. */
  detail: string
  /** Foto del ingrediente solo, cuadrada. Si falta, la ficha muestra un recuadro con el nombre. */
  image?: string
  /** Para vitaminas y minerales, en lugar de foto: un recuadro con su símbolo (Mg, Zn, C). */
  symbol?: string
  /** Autor y licencia de la foto, si no es propia. Se muestra debajo de la foto (lo pide la licencia). */
  credit?: { author: string; license: string; url: string }
  /** Título cuando el producto tiene un solo ingrediente, por ejemplo "¿Por qué el magnesio?". */
  question: string
  intro: string
  points: IngredientPoint[]
}
