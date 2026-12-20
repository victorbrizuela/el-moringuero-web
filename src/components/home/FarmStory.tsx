import { Reveal } from '@/components/ui/Reveal'
import { Link } from 'react-router-dom'
import { site } from '@/config/site'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Icon, type IconName } from '@/components/ui/Icon'
import { farmFacts } from '@/data/about'

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'sprout', title: 'La plantamos', text: `En nuestro campo de ${site.origin}.` },
  { icon: 'sun', title: 'La secamos a la sombra', text: 'Las ramas cuelgan dentro del invernadero hasta que la hoja se desprende sola.' },
  { icon: 'jar', title: 'La envasamos nosotros', text: `Molemos y envasamos en nuestro establecimiento, con RNE ${site.rne}.` },
]

/** Banda petróleo a dos columnas: la foto del campo y los tres pasos de la hoja hasta el frasco. */
export function FarmStory() {
  return (
    <section className="grid bg-verde-oscuro text-papel md:grid-cols-2">
      <div className="foto-ambiente aspect-[4/5] md:aspect-auto md:min-h-[44rem]">
        <img src={asset('img/editorial/hojas-taza.webp')} srcSet={srcSet('img/editorial/hojas-taza.webp')} sizes={sizes.half} alt="Hojas de moringa sobre la mesa, junto a una taza" loading="lazy" />
      </div>
      <Reveal className="grid content-center gap-8 px-[clamp(1.25rem,6vw,7rem)] py-16 md:py-24">
        <div className="grid gap-4">
          <p className="rotulo !text-lima">De nuestro campo</p>
          <h2 className="max-w-[14ch] font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.05]">Moringa que podés rastrear hasta la planta</h2>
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
        <dl className="grid grid-cols-3 gap-4 border-t border-papel/20 pt-6">
          {farmFacts.map((f) => (
            <div key={f.value} className="grid content-start gap-1">
              <dt className="font-serif text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight text-lima">{f.value}</dt>
              <dd className="text-[.85rem] leading-snug text-papel/75">{f.short}</dd>
            </div>
          ))}
        </dl>
        <Link to="/nosotros" className="enlace w-fit text-lima hover:!text-papel">Conocé el campo</Link>
      </Reveal>
    </section>
  )
}
