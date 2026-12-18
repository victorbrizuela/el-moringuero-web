import { reviews } from '@/data/reviews'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Reviews() {
  return (
    <section className="py-20 md:py-28">
      <div className="contenedor">
        <SectionHeading kicker="Opiniones" title={<>Lo que dicen quienes <em>ya compraron</em></>} />
        <div className="-mx-[clamp(1.25rem,4vw,3rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <Reveal as="figure" key={i} delay={i * 80} className="flex w-[78vw] shrink-0 snap-center flex-col justify-between gap-8 rounded-[var(--radius-tile)] border border-linea bg-papel p-7 sm:w-auto">
              <blockquote className="font-serif text-[1.6rem] leading-snug">“{r.text}”</blockquote>
              <figcaption className="text-sm text-suave">
                <span className="block font-medium text-tinta">{r.product}</span>
                {r.source}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
