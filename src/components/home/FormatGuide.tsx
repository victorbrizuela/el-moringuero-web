import { Link } from 'react-router-dom'
import { formatGuide } from '@/data/formats-guide'
import { catalog } from '@/lib/catalog'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function FormatGuide() {
  return (
    <section className="seccion lisa">
      <div className="contenedor">
        <SectionHeading kicker="Formatos" title={<>La misma hoja, <em>cuatro maneras</em> de tomarla</>}>
          Si no sabés por dónde empezar, elegí según cómo te queda más cómodo.
        </SectionHeading>
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {formatGuide.map((f, i) => {
            const count = catalog.filter((p) => p.format === f.id).length
            return (
              <Reveal key={f.id} delay={i * 80}>
                <Link to={`/tienda?formato=${f.id}`} className="group grid h-full content-start overflow-hidden rounded-[var(--radius-tile)] border border-linea bg-papel transition-[border-color,box-shadow] duration-300 hover:border-verde/40 hover:shadow-[0_18px_40px_-24px_rgba(43,33,24,.35)]">
                  <div className="relative aspect-square bg-arena">
                    <img src={asset(f.image)} srcSet={srcSet(f.image)} sizes={sizes.quarter} alt="" loading="lazy" className="absolute inset-0 size-full object-contain p-4 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="grid gap-3 p-4 md:p-6">
                    <h3 className="font-serif text-xl md:text-2xl">{f.name}</h3>
                    <dl className="grid gap-2 text-sm">
                      <div className="grid gap-0.5">
                        <dt className="rotulo !text-[0.62rem]">Sabor</dt>
                        <dd>{f.taste}</dd>
                      </div>
                      <div className="grid gap-0.5">
                        <dt className="rotulo !text-[0.62rem]">Ideal para</dt>
                        <dd className="text-suave">{f.bestFor}</dd>
                      </div>
                    </dl>
                    <p className="pt-1 text-sm font-medium text-verde">Ver {count} {count === 1 ? 'producto' : 'productos'}</p>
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
