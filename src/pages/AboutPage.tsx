import { Link } from 'react-router-dom'
import { MisionesMap } from '@/components/ui/MisionesMap'
import { SelvaBand } from '@/components/home/SelvaBand'
import { asset, sizes, srcSet } from '@/lib/asset'
import { site } from '@/config/site'
import { Reveal } from '@/components/ui/Reveal'
import { Process } from '@/components/home/Process'
import { usePageTitle } from '@/lib/usePageTitle'
import { story } from '@/data/about'
import { PressCarousel } from '@/components/home/PressCarousel'

/** Tres fotos del mismo alto y la misma proporción, alineadas. */
const photos = [
  { src: 'img/editorial/plantin.webp', alt: 'Planta joven de moringa', caption: 'Plantín de moringa' },
  { src: 'img/editorial/hojas-oscuras.webp', alt: 'Hojas de moringa a contraluz', caption: 'Hoja de moringa' },
  { src: 'img/editorial/secado.webp', alt: 'Un atado de ramas secándose colgado de un travesaño', caption: 'Secado en invernadero' },
]

export function AboutPage() {
  usePageTitle('Nosotros', 'El Moringuero nació en Posadas hace más de quince años. Hoy cultivamos la moringa en dos predios de Olegario Víctor Andrade, Misiones, la secamos de manera natural y elaboramos cada producto.')
  return (
    <>
      <header className="primera-pantalla relative isolate flex items-end overflow-hidden text-papel">
        <img src={asset('img/editorial/hojas-calidas.webp')} srcSet={srcSet('img/editorial/hojas-calidas.webp', true)} sizes="100vw" alt="Ramas de moringa con luz de la tarde" fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(14,22,12,.85)_0%,rgba(14,22,12,.35)_45%,rgba(14,22,12,.05)_75%)]" />
        <div className="contenedor grid gap-5 pt-12 pb-14 md:pb-20">
          <p className="rotulo !text-lima">Nosotros</p>
          <h1 className="titulo-xl max-w-[15ch]">Más de 15 años con la moringa</h1>
          <p className="max-w-[46ch] text-lg text-papel/90">Cultivo, secado y elaboración propios en {site.origin}.</p>
        </div>
      </header>

      <section className="seccion contenedor grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <Reveal className="grid content-start gap-4">
          <p className="rotulo">Nuestra historia</p>
          <h2 className="titulo-lg max-w-[13ch]">Más de quince años con la moringa</h2>
          <MisionesMap className="mt-8 max-w-[19rem] max-md:hidden" />
        </Reveal>
        <Reveal className="grid content-start gap-5 text-[1.08rem] leading-relaxed text-suave">
          {story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </Reveal>
      </section>

      <section className="seccion contenedor grid auto-cols-[80%] grid-flow-col gap-4 overflow-x-auto [scrollbar-width:none] snap-x snap-mandatory scroll-px-[clamp(1.25rem,4.4vw,4rem)] sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-3 sm:overflow-visible">
        {photos.map((p, i) => (
          <Reveal as="figure" key={p.src} delay={i * 90} className="grid snap-start content-start gap-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-tile)] bg-arena">
              <img src={asset(p.src)} srcSet={srcSet(p.src)} sizes={sizes.third} alt={p.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
            </div>
            <figcaption className="text-sm text-suave">{p.caption}</figcaption>
          </Reveal>
        ))}
      </section>

      <SelvaBand link={false} />
      <Process />

      <section className="seccion contenedor grid gap-14 md:grid-cols-2 md:gap-16">
        <Reveal className="grid content-start gap-5">
          <p className="rotulo">Sin agroquímicos</p>
          <h2 className="titulo-lg max-w-[14ch]">Cultivo sin agroquímicos</h2>
          <p className="text-[1.08rem] leading-relaxed text-suave">Abono con lombricompuesto, sin herbicidas ni insecticidas. Otras especies crecen entre las plantas y mantienen el equilibrio del cultivo. Todos los ingredientes son de origen natural, incluidos los minerales. Producción de cero emisiones.</p>
        </Reveal>
        <Reveal className="grid content-start gap-5">
          <p className="rotulo">Investigación</p>
          <h2 className="titulo-lg max-w-[14ch]">Respaldo académico</h2>
          <p className="text-[1.08rem] leading-relaxed text-suave">Nuestra moringa ha sido estudiada por la Universidad Nacional de Entre Ríos (Oro Verde), la Universidad Nacional de Misiones y la Universidad de Buenos Aires. Junto a la Facultad de Ingeniería de la UBA desarrollamos carbón activado a partir de la rama.</p>
        </Reveal>
      </section>

      <section id="prensa" className="seccion scroll-mt-32 border-t border-linea">
        <PressCarousel eyebrow="En los medios" title="En los medios" intro="" />
      </section>

      <section className="bg-arena">
        <div className="contenedor grid justify-items-center gap-6 py-16 text-center md:py-20">
          <p className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-suave">
            <span>RNE {site.rne}</span>
            <span>Hoja de moringa admitida en el Código Alimentario Argentino</span>
            <span>Industria Argentina</span>
          </p>
          <Link to="/tienda" className="btn btn-primario">Ver la tienda</Link>
        </div>
      </section>
    </>
  )
}
