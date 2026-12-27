import type { IngredientId } from '@/types/ingredients'
import type { FormatId, Product } from '@/types/catalog'

/**
 * Productos nuevos que todavía no tienen todos sus datos: tinturas madre, yacón,
 * y las líneas de cosmética y mascotas, que se cargan ocultas hasta que salgan.
 * Lo que falta de cada uno queda en `pending` y se muestra como "a confirmar".
 */
function nuevo(p: Pick<Product, 'slug' | 'name' | 'summary' | 'format' | 'availability'> & Partial<Product>): Product {
  return {
    presentation: '',
    needs: [],
    price: null,
    featured: false,
    images: [],
    unit: 'unidad',
    dailyDose: null,
    daysSupply: null,
    supplyText: '',
    ingredients: [],
    composition: [],
    servingText: '',
    compositionNotes: '',
    howToTake: '',
    forWhom: [],
    faq: [],
    related: [],
    pending: [],
    ...p,
  }
}

const TINTURAS: { slug: string; name: string; ingredients: IngredientId[] }[] = [
  { slug: 'tintura-moringa', name: 'Moringa', ingredients: ['moringa'] },
  { slug: 'tintura-te-verde', name: 'Té verde', ingredients: ['te-verde'] },
  { slug: 'tintura-jengibre', name: 'Jengibre', ingredients: ['jengibre'] },
  { slug: 'tintura-graviola', name: 'Graviola', ingredients: ['graviola'] },
  { slug: 'tintura-moringa-graviola', name: 'Moringa con graviola', ingredients: ['moringa', 'graviola'] },
  { slug: 'tintura-te-verde-moringa', name: 'Té verde con moringa', ingredients: ['te-verde', 'moringa'] },
  { slug: 'tintura-carqueja', name: 'Carqueja', ingredients: ['carqueja'] },
  { slug: 'tintura-frambuesa', name: 'Frambuesa', ingredients: ['frambuesa'] },
  { slug: 'tintura-pasionaria-moringa', name: 'Pasionaria con moringa', ingredients: ['pasionaria', 'moringa'] },
]

const tinturas = TINTURAS.map((t, i) =>
  nuevo({
    slug: t.slug,
    name: `Tintura madre de ${t.name.charAt(0).toLowerCase()}${t.name.slice(1)}`,
    summary: `Tintura madre de ${t.name.charAt(0).toLowerCase()}${t.name.slice(1)}.`,
    format: 'tintura',
    availability: 'coming-soon',
    unit: 'gota',
    images: [`img/productos/${t.slug}-1.webp`],
    ingredients: t.ingredients,
    related: TINTURAS.filter((_, j) => j !== i).slice(0, 3).map((x) => x.slug),
    pending: ['Precio, contenido del frasco, modo de uso y si se vende ya.'],
  }),
)

const yacon = nuevo({
  slug: 'yacon-comprimidos',
  name: 'Yacón',
  summary: 'Raíz de yacón en comprimidos.',
  format: 'comprimidos',
  availability: 'out-of-stock',
  unit: 'comprimido',
  images: ['img/productos/yacon-comprimidos-1.webp'],
  ingredients: ['yacon'],
  related: ['moringa-400', 'hibiscus-complex'],
  pending: ['Fórmula (yacón con qué), presentación, dosis y precio.'],
})

const oculto = (slug: string, name: string, summary: string, format: FormatId) =>
  nuevo({ slug, name, summary, format, availability: 'coming-soon', hidden: true, pending: ['Todo: presentación, ingredientes, modo de uso, precio y foto.'] })

const cosmetica = [
  oculto('crema-carqueja', 'Crema de carqueja', 'Crema con extracto de carqueja.', 'cosmetica'),
  oculto('crema-moringa', 'Crema de moringa', 'Crema con extracto de moringa.', 'cosmetica'),
  oculto('crema-tapecue', 'Crema de tapecué', 'Crema con extracto de tapecué.', 'cosmetica'),
  oculto('crema-te-verde', 'Crema de té verde', 'Crema con extracto de té verde.', 'cosmetica'),
  oculto('crema-gold', 'Crema Gold', 'Crema Gold.', 'cosmetica'),
  oculto('mascarilla-facial', 'Mascarilla facial', 'Mascarilla facial.', 'cosmetica'),
]

const mascotas = [
  oculto('spray-bucal-mascotas', 'Spray bucal para mascotas', 'Spray para la boca de perros y gatos.', 'mascotas'),
  oculto('shampoo-mascotas', 'Shampoo para mascotas', 'Shampoo para perros y gatos.', 'mascotas'),
  oculto('acondicionador-mascotas', 'Acondicionador para mascotas', 'Acondicionador para perros y gatos.', 'mascotas'),
]

export const nuevos: Product[] = [...tinturas, yacon, ...cosmetica, ...mascotas]
