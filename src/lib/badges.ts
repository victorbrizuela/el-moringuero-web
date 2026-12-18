import type { Product } from '@/types/catalog'

/**
 * Sellos de la ficha. Salen del texto de notas de composición que ya está cargado,
 * así no se muestra ningún sello que no figure en los datos del producto.
 */
const KNOWN = ['Sin TACC', 'Sin lactosa', 'Apto vegano', 'Sin excipientes ni aditivos', 'Un solo ingrediente', 'Sin sabor']

export function productBadges(p: Product) {
  const notes = p.compositionNotes.toLowerCase()
  return KNOWN.filter((b) => notes.includes(b.toLowerCase()))
}
