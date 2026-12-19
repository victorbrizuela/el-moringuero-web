import { useState } from 'react'
import { Link } from 'react-router-dom'
import { needs } from '@/data/taxonomy'
import { productsByNeed, isPurchasable } from '@/lib/catalog'
import { Icon } from '@/components/ui/Icon'
import { ProductCarousel } from '@/components/product/ProductCarousel'
import type { NeedId } from '@/types/catalog'

/** "Lo más elegido para [objetivo]": el título tiene un selector que cambia la fila de productos. */
export function ProductExplorer() {
  const [need, setNeed] = useState<NeedId>('energia')
  const list = productsByNeed(need).sort((a, b) => Number(isPurchasable(b)) - Number(isPurchasable(a)))
  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <h2 className="titulo-lg flex flex-wrap items-baseline gap-x-3">
            <span>Lo más elegido para</span>
            <label className="relative inline-flex max-w-full items-baseline gap-2 border-b border-tinta text-verde has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-verde">
              <span aria-hidden="true" className="lowercase">{needs.find((n) => n.id === need)?.name}</span>
              <Icon name="down" className="size-6 shrink-0 self-center" />
              <select value={need} onChange={(e) => setNeed(e.target.value as NeedId)} aria-label="Elegí un objetivo" className="absolute inset-0 cursor-pointer opacity-0">
                {needs.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}
              </select>
            </label>
          </h2>
          <Link to={`/tienda?para=${need}`} className="btn btn-contorno btn-chico w-fit">Ver todo ({list.length})</Link>
        </div>
        <ProductCarousel key={need} products={list} label="Productos según el objetivo elegido" />
      </div>
    </section>
  )
}
