import { Link } from 'react-router-dom'
import { lines } from '@/data/taxonomy'
import { productsByLine } from '@/lib/catalog'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'

/**
 * Las líneas de la tienda en tres fotos grandes. La moringa va primero y ocupa más lugar;
 * las otras líneas quedan a la vista sin competir con ella.
 */
export function LineTiles() {
  return (
    <section className="seccion">
      <div className="contenedor grid gap-10">
        <Reveal className="grid gap-3 md:max-w-[40rem]">
          <p className="rotulo">Nuestras líneas</p>
          <h2 className="titulo-lg">La moringa al centro, y lo que creció a su alrededor</h2>
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-[1.3fr_1fr_1fr] md:gap-5">
          {lines.map((l, i) => {
            const count = productsByLine(l.id).length
            return (
              <Reveal as="li" key={l.id} delay={i * 90}>
                <Link to={`/tienda?linea=${l.id}`} className="group relative isolate flex aspect-[4/5] items-end overflow-hidden rounded-[var(--radius-tile)] text-papel md:aspect-auto md:h-[34rem]">
                  <img src={asset(l.image)} srcSet={srcSet(l.image)} sizes={sizes.third} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(10,20,14,.8)_0%,rgba(10,20,14,.15)_55%,rgba(10,20,14,0)_100%)]" />
                  <span className="grid gap-2 p-6 md:p-8">
                    <span className="text-[0.8rem] tracking-[0.16em] text-papel/80 uppercase">{count} {count === 1 ? 'producto' : 'productos'}</span>
                    <span className="flex items-center gap-3 font-serif text-[clamp(1.9rem,2.8vw,2.6rem)] leading-tight">
                      {l.name}
                      <Icon name="right" className="size-6 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="max-w-[32ch] text-papel/85">{l.description}</span>
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
