import { useRef, type ReactNode } from 'react'
import { Icon } from '@/components/ui/Icon'
import type { Product } from '@/types/catalog'
import { ProductCard } from './ProductCard'

/** Fila de productos que se desplaza de a una tarjeta, con flechas en computadora. */
export function ProductCarousel({ products, label, renderItem }: { products: Product[]; label: string; renderItem?: (p: Product) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 24), behavior: 'smooth' })
  }
  const arrows = products.length > 4
  return (
    <div className="relative" role="region" aria-roledescription="carrusel" aria-label={label}>
      <div ref={ref} className="carrusel">
        {products.map((p) => <div key={p.slug}>{renderItem ? renderItem(p) : <ProductCard product={p} />}</div>)}
      </div>
      {arrows && (
        <>
          <button onClick={() => move(-1)} className="absolute -left-5 hidden size-11 place-items-center rounded-full border border-tinta/20 bg-fondo shadow-sm transition-colors hover:bg-arena lg:grid" style={{ top: '22%' }} aria-label="Anteriores"><Icon name="left" /></button>
          <button onClick={() => move(1)} className="absolute -right-5 hidden size-11 place-items-center rounded-full border border-tinta/20 bg-fondo shadow-sm transition-colors hover:bg-arena lg:grid" style={{ top: '22%' }} aria-label="Siguientes"><Icon name="right" /></button>
        </>
      )}
    </div>
  )
}
