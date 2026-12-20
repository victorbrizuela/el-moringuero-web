import { Link } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/config/site'
import { asset, sizes, srcSet } from '@/lib/asset'

/**
 * Banda a todo el ancho con la selva misionera, el entorno donde crece nuestra moringa.
 * Foto grande de fondo y, en pantallas anchas, una segunda foto chica con la tierra colorada.
 */
export function SelvaBand({ link = true }: { link?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0c1a12] text-papel">
      <img
        src={asset('img/editorial/selva.webp')}
        srcSet={srcSet('img/editorial/selva.webp', true)}
        sizes={sizes.full}
        alt="Selva misionera con un río entre los árboles, a la luz de la tarde"
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover object-[60%_50%] paralaje"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(8,20,14,.78)_0%,rgba(8,20,14,.45)_45%,rgba(8,20,14,.05)_75%)]" />
      <div className="contenedor grid min-h-[34rem] items-end md:min-h-[min(52rem,92svh)] gap-10 py-16 md:grid-cols-[1fr_auto] md:py-24">
        <Reveal className="grid max-w-[34rem] gap-5">
          <p className="rotulo !text-lima">Donde crece</p>
          <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.04]">En el entorno de la selva misionera</h2>
          <p className="text-[1.08rem] leading-relaxed text-papel/85">
            Nuestro campo está en {site.origin}. Ahí la moringa crece en tierra colorada, con el calor húmedo y las lluvias de la selva paranaense.
          </p>
          {link && <Link to="/nosotros" className="enlace enlace-flecha mt-2 w-fit text-lima hover:!text-papel">Conocé el campo</Link>}
        </Reveal>
        <Reveal delay={150} as="figure" className="hidden w-[15rem] rotate-[1.5deg] gap-3 rounded-[1rem] bg-papel p-2.5 pb-4 text-tinta shadow-[0_24px_60px_-20px_rgba(0,0,0,.7)] md:grid lg:w-[16.5rem]">
          <div className="aspect-[4/5] overflow-hidden rounded-[.6rem]">
            <img
              src={asset('img/editorial/tierra-colorada.webp')}
              srcSet={srcSet('img/editorial/tierra-colorada.webp')}
              sizes="17rem"
              alt="Camino de tierra colorada entre árboles"
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
          <figcaption className="px-1.5 font-serif text-[1.05rem] leading-snug">Tierra colorada, el suelo de la selva paranaense</figcaption>
        </Reveal>
      </div>
    </section>
  )
}
