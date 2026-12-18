import { asset, sizes, srcSet } from '@/lib/asset'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const processSteps = [
  { title: 'Cultivo', text: 'Plantamos y cuidamos la moringa en la tierra colorada de nuestro campo.', image: 'img/cultivo/surcos.webp', alt: 'Surcos de moringa en el campo', cover: true },
  { title: 'Cosecha', text: 'Cortamos las ramas enteras, con todas sus hojas, cuando la planta está lista.', image: 'img/cultivo/ramas-cosechadas.webp', alt: 'Ramas de moringa recién cosechadas', cover: true },
  { title: 'Secado', text: 'Las ramas se cuelgan dentro del invernadero y se secan a la sombra.', image: 'img/cultivo/secado.webp', alt: 'Ramas de moringa colgadas para secar en el invernadero', cover: true },
  { title: 'Elaboración', text: 'Molemos la hoja seca y la envasamos. Cada pote sale rotulado con su RNPA.', image: 'img/productos/golden-mix-comprimidos-2.webp', alt: 'Un frasco de comprimidos rodeado de comprimidos', cover: false },
]

export function Process({ heading = true }: { heading?: boolean }) {
  return (
    <section className="seccion bg-papel">
      <div className="contenedor">
        {heading && (
          <SectionHeading kicker="Cómo la hacemos" title={<>Del campo <em>al frasco</em></>}>
            Son cuatro pasos y los hacemos todos nosotros.
          </SectionHeading>
        )}
        <ol className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-5 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90} className="grid content-start gap-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-tile)] bg-arena">
                <img src={asset(step.image)} srcSet={srcSet(step.image)} sizes={sizes.quarter} alt={step.alt} loading="lazy" className={`absolute inset-0 size-full ${step.cover ? 'object-cover' : 'object-contain p-5 mix-blend-multiply md:p-8'}`} />
                <span className="absolute top-4 left-4 grid size-9 place-items-center rounded-full bg-papel/90 font-serif text-lg md:size-10">{i + 1}</span>
              </div>
              <div className="grid gap-1.5 md:gap-2">
                <h3 className="font-serif text-2xl">{step.title}</h3>
                <p className="text-sm text-suave md:text-base">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
