import { Reveal } from '@/components/ui/Reveal'
import { Link } from 'react-router-dom'
import { site } from '@/config/site'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Icon, type IconName } from '@/components/ui/Icon'

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'sprout', title: 'Cultivo propio', text: `Dos predios de producción en ${site.origin}, sin agroquímicos.` },
  { icon: 'sun', title: 'Secado natural', text: 'Secamos la hoja de manera natural, en invernadero.' },
  { icon: 'jar', title: 'Elaboración propia', text: `Molienda, comprimido y envasado en planta propia. RNE ${site.rne}.` },
]

/** Banda petróleo a dos columnas: la foto del campo y los tres pasos de la hoja hasta el frasco. */
export function FarmStory() {
  return (
    <section className="grid bg-verde-oscuro text-papel md:grid-cols-2">
      <div className="foto-ambiente aspect-[4/5] md:aspect-auto md:min-h-[44rem]">
        <img src={asset('img/editorial/hojas-luz.webp')} srcSet={srcSet('img/editorial/hojas-luz.webp')} sizes={sizes.half} alt="Hojas de moringa al sol" loading="lazy" />
      </div>
      <Reveal className="grid content-center gap-8 px-[clamp(1.25rem,6vw,7rem)] py-16 md:py-24">
        <div className="grid gap-4">
          <p className="rotulo !text-lima">Origen</p>
          <h2 className="max-w-[14ch] titulo-editorial">Cómo trabajamos</h2>
        </div>
        <ul className="grid gap-6">
          {steps.map((s) => (
            <li key={s.title} className="grid grid-cols-[3rem_1fr] items-start gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-lima text-verde-oscuro"><Icon name={s.icon} className="size-6" /></span>
              <span className="grid gap-1">
                <span className="text-[1.1rem] font-bold">{s.title}</span>
                <span className="text-papel/80">{s.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <Link to="/nosotros" className="enlace enlace-flecha w-fit text-lima hover:!text-papel">Nuestra historia</Link>
      </Reveal>
    </section>
  )
}
