import type { FormatId } from '@/types/catalog'

/** Guía para elegir formato. Sale de la pregunta frecuente "¿Comprimidos, cápsulas o polvo?". */
export const formatGuide: { id: FormatId; name: string; taste: string; bestFor: string; image: string }[] = [
  { id: 'comprimidos', name: 'Comprimidos', taste: 'Sin sabor', bestFor: 'Tomar con agua y llevar a todos lados', image: 'img/productos/moringa-vitc-comprimidos-1.webp' },
  { id: 'capsulas', name: 'Cápsulas', taste: 'Sin sabor', bestFor: 'Combinaciones de ingredientes, fáciles de tragar', image: 'img/productos/golden-mix-capsulas-2.webp' },
  { id: 'polvo', name: 'Polvo', taste: 'Vegetal suave', bestFor: 'Batidos, comidas y mate. Es el que más rinde', image: 'img/productos/polvo-40g-1.webp' },
  { id: 'hoja', name: 'Triturada', taste: 'Vegetal suave', bestFor: 'Mate e infusiones', image: 'img/productos/triturada-1.webp' },
]

/** Lo que aporta la hoja, según la página de la moringa. Sin cantidades: no hay análisis cargado todavía. */
export const leafNutrients = ['Proteína vegetal', 'Vitamina A', 'Vitamina C', 'Calcio', 'Hierro', 'Antioxidantes']
