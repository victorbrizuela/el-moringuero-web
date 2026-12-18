import { Link } from 'react-router-dom'
import { needs } from '@/data/taxonomy'
import { productsByNeed } from '@/lib/catalog'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function NeedsGrid() {
  return (
    <section className="seccion lisa">
      <div className="contenedor">
        <SectionHeading kicker="Elegí por objetivo" title={<>Según lo que <em>buscás</em></>} />
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {needs.map((need, i) => {
            const list = productsByNeed(need.id)
            const cover = list.find((p) => p.images.length)?.images[0]
            return (
              <Reveal key={need.id} delay={i * 80}>
                <Link to={`/tienda?para=${need.id}`} className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-tile)] bg-arena transition-colors hover:bg-[#e8dfcc]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {cover && <img src={asset(cover)} srcSet={srcSet(cover)} sizes={sizes.quarter} alt="" loading="lazy" className="absolute inset-0 size-full object-contain p-4 mix-blend-multiply md:p-6 transition-transform duration-700 group-hover:scale-105" />}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4 pt-0 md:p-6 md:pt-0">
                    <h3 className="font-serif text-xl leading-tight md:text-2xl">{need.name}</h3>
                    <p className="hidden text-sm text-suave sm:block">{need.description}</p>
                    <p className="mt-auto flex items-center gap-2 pt-4 text-sm font-medium text-verde">
                      {list.length} productos <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
