import { Reveal } from '@/components/ui/Reveal'
import { Link } from 'react-router-dom'
import { needs } from '@/data/taxonomy'
import { productsByNeed, isPurchasable } from '@/lib/catalog'
import { ProductImage } from '@/components/ui/ProductImage'
import { Icon } from '@/components/ui/Icon'

/** Cuatro objetivos con la foto del producto más elegido de cada uno. Llevan a la tienda filtrada. */
export function NeedTiles() {
  return (
    <section className="seccion">
      <div className="contenedor grid gap-10">
        <div className="grid gap-2">
          <p className="rotulo">Comprá por objetivo</p>
          <h2 className="titulo-lg">Para cada momento del día</h2>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
          {needs.map((need, i) => {
            const list = productsByNeed(need.id).filter(isPurchasable)
            const cover = list.find((p) => p.featured) ?? list[0]
            return (
              <Reveal as="li" key={need.id} delay={i * 90}>
                <Link to={`/tienda?para=${need.id}`} className="group grid gap-3">
                  <ProductImage src={cover?.images[0]} alt="" className="rounded-[var(--radius-tile)] [&_img]:group-hover:scale-[1.04]" />
                  <h3 className="flex items-center justify-between gap-3 text-[1.1rem] leading-snug font-bold group-hover:underline md:text-[1.2rem]">
                    {need.name}
                    <Icon name="right" className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </h3>
                  <p className="text-[0.95rem] text-suave">{need.description}</p>
                </Link>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
