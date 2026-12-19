import { Link } from 'react-router-dom'
import { site } from '@/config/site'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Icon, type IconName } from '@/components/ui/Icon'

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'sprout', title: 'La plantamos', text: `En nuestro campo de ${site.origin}.` },
  { icon: 'sun', title: 'La secamos a la sombra', text: 'Las ramas cuelgan dentro del invernadero hasta que la hoja queda seca.' },
  { icon: 'jar', title: 'La envasamos nosotros', text: `Cada producto tiene su RNPA y la empresa su RNE ${site.rne}.` },
]

/** Banda petróleo a dos columnas: la foto del campo y los tres pasos de la hoja hasta el frasco. */
export function FarmStory() {
  return (
    <section className="grid bg-verde-oscuro text-papel md:grid-cols-2">
      <div className="foto-ambiente min-h-[20rem] md:min-h-[34rem]">
        <img src={asset('img/cultivo/surcos.webp')} srcSet={srcSet('img/cultivo/surcos.webp')} sizes={sizes.half} alt="Surcos de moringa en nuestro campo" loading="lazy" />
      </div>
      <div className="grid content-center gap-8 px-[clamp(1.25rem,5vw,5rem)] py-14 md:py-20">
        <div className="grid gap-4">
          <p className="rotulo !text-lima">De nuestro campo</p>
          <h2 className="titulo-lg max-w-[18ch]">Moringa que podés rastrear hasta la planta</h2>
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
        <Link to="/nosotros" className="enlace w-fit text-lima hover:!text-papel">Conocé el campo</Link>
      </div>
    </section>
  )
}
