import { press, outlets } from '@/data/about'
import { asset } from '@/lib/asset'
import { mercadoLibreLink } from '@/config/site'
import { useCarousel } from '@/lib/useCarousel'
import { CarouselArrows } from '@/components/ui/CarouselArrows'

/**
 * Notas de prensa en un carrusel de tarjetas, con flechas junto al título.
 * La misma pieza va en la portada (con la tarjeta de opiniones de Mercado Libre al final) y en Nosotros.
 */
export function PressCarousel({ eyebrow, title, intro, withReviews = false }: { eyebrow: string; title: string; intro?: string; withReviews?: boolean }) {
  const { ref, move, canPrev, canNext } = useCarousel()
  return (
    <div className="contenedor" role="region" aria-roledescription="carrusel" aria-label={eyebrow}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
        <div className="grid gap-3">
          <p className="rotulo">{eyebrow}</p>
          <h2 className="titulo-lg max-w-[18ch]">{title}</h2>
          {intro && <p className="max-w-[52ch] text-suave">{intro}</p>}
        </div>
        <CarouselArrows move={move} canPrev={canPrev} canNext={canNext} />
      </div>
      <div ref={ref} className="carrusel tres">
        {press.map((n) => (
          <a key={n.url} href={n.url} target="_blank" rel="noopener" className="group flex min-h-[17rem] flex-col rounded-[var(--radius-tile)] border border-linea bg-papel p-7 transition-colors hover:bg-arena md:p-8">
            <span className="grid gap-3">
              <span className="flex h-10 items-center"><OutletLogo outlet={n.outlet} /></span>
              <span className="text-[.8rem] font-bold uppercase tracking-[.16em] text-oliva">{n.date}</span>
            </span>
            <span className="mt-5 mb-8 font-serif text-[1.45rem] leading-[1.2] md:text-[1.6rem]">{n.title}</span>
            <span className="enlace enlace-flecha mt-auto w-fit text-[.95rem]">Leer la nota</span>
          </a>
        ))}
        {withReviews && (
          <article className="flex min-h-[17rem] flex-col rounded-[var(--radius-tile)] bg-verde-oscuro p-7 text-papel md:p-8">
            <p className="text-[.8rem] font-bold uppercase tracking-[.16em] text-lima">Opiniones de compradores</p>
            <h3 className="mt-5 mb-8 font-serif text-[1.45rem] leading-[1.2] md:text-[1.6rem]">Las opiniones de quienes ya nos compraron</h3>
            <a href={mercadoLibreLink} target="_blank" rel="noopener" className="btn btn-lima mt-auto w-fit max-w-full whitespace-normal text-center max-lg:w-full max-lg:px-4">Ver en Mercado Libre</a>
          </article>
        )}
      </div>
    </div>
  )
}

/** Logo del medio en un solo color. Todos ocupan más o menos la misma superficie, así ninguno pesa más que otro. */
function OutletLogo({ outlet }: { outlet: string }) {
  const o = outlets[outlet]
  if (!o) return <span className="text-[.8rem] font-bold uppercase tracking-[.16em] text-oliva">{outlet}</span>
  const area = 3600
  const h = Math.min(40, Math.sqrt((area * (o.scale ?? 1)) / o.ratio))
  const url = `url(${asset(o.logo)})`
  return (
    <span
      role="img"
      aria-label={outlet}
      className="block bg-tinta/80 transition-colors group-hover:bg-tinta"
      style={{ height: h, width: h * o.ratio, maskImage: url, WebkitMaskImage: url, maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' }}
    />
  )
}
