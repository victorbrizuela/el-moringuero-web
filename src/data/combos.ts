import type { Product } from '@/types/catalog'

/**
 * Packs de dos envases. Se arman a partir del producto suelto, así la composición, el modo de uso
 * y las preguntas quedan en un solo lugar. Acá solo va lo que cambia: precio y fotos.
 */
const PACKS_X2: { base: string; price: number | null; images: string[]; featured?: boolean }[] = [
  { base: 'moringa-400', price: 24990, featured: true, images: ['img/productos/moringa-400-x2-1.webp', 'img/productos/moringa-400-x2-escena.webp'] },
  { base: 'golden-mix-capsulas', price: 25899, featured: true, images: ['img/productos/golden-mix-capsulas-x2-1.webp', 'img/productos/golden-mix-capsulas-x2-escena.webp'] },
  { base: 'moringa-vitc-comprimidos', price: 24645, featured: true, images: ['img/productos/moringa-vitc-comprimidos-x2-1.webp', 'img/productos/moringa-vitc-comprimidos-x2-escena.webp'] },
  { base: 'golden-mix-comprimidos', price: 27200, images: ['img/productos/golden-mix-comprimidos-x2-1.webp', 'img/productos/golden-mix-comprimidos-x2-escena.webp'] },
]

const plural = (n: number, w: string) => (n === 1 ? w : `${w}s`)

export function combosX2(sueltos: Product[]): Product[] {
  return PACKS_X2.flatMap(({ base, price, images, featured }) => {
    const p = sueltos.find((x) => x.slug === base)
    if (!p || !p.containers) return []
    const c = { ...p.containers, count: 2 }
    const total = c.units * 2
    const envases = `${c.name}s`
    return [{
      ...p,
      slug: `${base}-x2`,
      name: `${p.name} x2`,
      summary: `Dos ${envases} de ${p.name}.`,
      presentation: `${total} ${plural(total, p.unit)} (2 ${envases} de ${c.units})`,
      format: 'pack',
      price,
      featured: featured ?? false,
      images,
      ambientImage: undefined,
      containers: c,
      daysSupply: p.daysSupply ? p.daysSupply * 2 : null,
      daysSupplyMax: p.daysSupplyMax ? p.daysSupplyMax * 2 : undefined,
      supplyText: p.dailyDose ? `${total} ${plural(total, p.unit)}, ${p.dailyDoseMin ? `${p.dailyDoseMin} a ` : ''}${p.dailyDose} por día, ${p.daysSupply! * 2}${p.daysSupplyMax ? ` a ${p.daysSupplyMax * 2}` : ''} días` : '',
      related: [base, ...p.related.filter((r) => r !== `${base}-x2`)].slice(0, 3),
      pending: p.pending.filter((x) => !x.startsWith('Precio del pote solo')),
    } satisfies Product]
  })
}
