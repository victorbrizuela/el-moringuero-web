import { asset, sizes, srcSet } from '@/lib/asset'
import { site } from '@/config/site'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pending } from '@/components/ui/Pending'
import { Reveal } from '@/components/ui/Reveal'
import { Process } from '@/components/home/Process'
import { usePageTitle } from '@/lib/usePageTitle'

const photos = [
  { src: 'img/editorial/hojas-oscuras.webp', alt: 'Hojas de moringa a contraluz', caption: 'La hoja de moringa' },
  { src: 'img/editorial/hojas-sol.webp', alt: 'Ramas de moringa al sol', caption: 'Hoja fresca, antes de secarse' },
  { src: 'img/editorial/polvo-cuenco.webp', alt: 'Moringa en polvo en un cuenco', caption: 'Hoja seca y molida' },
]

export function AboutPage() {
  usePageTitle('Nosotros')
  return (
    <>
      <PageHeader kicker="Nosotros" title="Productores de moringa en Misiones">
        Cultivamos nuestra propia moringa en {site.origin}. Plantamos, cosechamos, secamos, molemos y envasamos.
      </PageHeader>

      <section className="contenedor grid gap-4 pb-20 sm:grid-cols-3">
        {photos.map((p, i) => (
          <Reveal as="figure" key={p.src} delay={i * 90} className={`grid gap-3 ${i === 1 ? 'sm:translate-y-12' : ''}`}>
            <div className="relative aspect-[3/4] overflow-hidden ">
              <img src={asset(p.src)} srcSet={srcSet(p.src)} sizes={sizes.third} alt={p.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
            </div>
            <figcaption className="text-sm text-suave">{p.caption}</figcaption>
          </Reveal>
        ))}
      </section>

      <section className="seccion contenedor grid gap-10 md:grid-cols-2">
        <h2 className="titulo-lg max-w-[14ch]">Un campo, una planta y todo el proceso</h2>
        <div className="grid content-start gap-5 text-lg text-suave">
          <p>La moringa crece rápido, aguanta el calor y da hojas todo el año. Por eso se adaptó tan bien a la tierra colorada misionera.</p>
          <p>Nuestra historia, quiénes somos y cómo empezamos <Pending label="texto a completar" /></p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <span>RNE {site.rne}</span>
            <span>RNPA en cada producto</span>
            <span>Industria Argentina</span>
          </p>
        </div>
      </section>

      <Process />
    </>
  )
}
