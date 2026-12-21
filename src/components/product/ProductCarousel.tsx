import type { ReactNode } from 'react'
import { Icon } from '@/components/ui/Icon'
import { useCarousel } from '@/lib/useCarousel'
import type { Product } from '@/types/catalog'
import { ProductCard } from './ProductCard'

/** Fila de productos que se desplaza de a una tarjeta, con flechas a los costados en computadora. */
export function ProductCarousel({ products, label, renderItem }: { products: Product[]; label: string; renderItem?: (p: Product) => ReactNode }) {
  const { ref, move, canPrev, canNext } = useCarousel()
  const arrows = products.length > 4
  const flecha = 'absolute hidden size-11 place-items-center rounded-full border border-tinta/20 bg-fondo shadow-sm transition-colors hover:bg-arena disabled:opacity-0 lg:grid'
  return (
    <div className="relative" role="region" aria-roledescription="carrusel" aria-label={label}>
      <div ref={ref} className="carrusel">
        {products.map((p) => <div key={p.slug}>{renderItem ? renderItem(p) : <ProductCard product={p} />}</div>)}
      </div>
      {arrows && (
        <>
          <button onClick={() => move(-1)} disabled={!canPrev} className={`${flecha} -left-5`} style={{ top: '22%' }} aria-label="Anteriores"><Icon name="left" /></button>
          <button onClick={() => move(1)} disabled={!canNext} className={`${flecha} -right-5`} style={{ top: '22%' }} aria-label="Siguientes"><Icon name="right" /></button>
        </>
      )}
    </div>
  )
}
