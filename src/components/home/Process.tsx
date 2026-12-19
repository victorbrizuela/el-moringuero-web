import { asset, sizes, srcSet } from '@/lib/asset'
import { Icon, type IconName } from '@/components/ui/Icon'

export const processSteps: { title: string; text: string; icon: IconName }[] = [
  { title: 'Todo empieza en la tierra', text: 'Plantamos y cuidamos la moringa en la tierra colorada de nuestro campo.', icon: 'sprout' },
  { title: 'Cosechamos la rama entera', text: 'Cortamos las ramas con todas sus hojas cuando la planta está lista.', icon: 'leaf' },
  { title: 'Secamos a la sombra', text: 'Las ramas se cuelgan dentro del invernadero, lejos del sol directo.', icon: 'sun' },
  { title: 'Molemos y envasamos', text: 'Molemos la hoja seca y la envasamos. Cada pote sale rotulado con su RNPA.', icon: 'jar' },
]

/** Los cuatro pasos sobre petróleo: foto a la izquierda, pasos con flechas a la derecha. */
export function Process() {
  return (
    <section className="grid bg-verde-oscuro text-papel md:grid-cols-2">
      <div className="foto-ambiente min-h-[22rem] md:min-h-full">
        <img src={asset('img/cultivo/secado.webp')} srcSet={srcSet('img/cultivo/secado.webp')} sizes={sizes.half} alt="Ramas de moringa colgadas para secar en el invernadero" loading="lazy" />
      </div>
      <ol className="grid gap-2 px-[clamp(1.25rem,5vw,5rem)] py-14 md:py-20">
        {processSteps.map((s, i) => (
          <li key={s.title} className="grid">
            <div className="grid grid-cols-[3.5rem_1fr] gap-5 md:grid-cols-[4.5rem_1fr]">
              <Icon name={s.icon} className="size-12 text-papel md:size-14" />
              <div className="grid gap-1.5">
                <p className="rotulo !text-papel/70 !text-[0.78rem]">Paso {i + 1}</p>
                <h3 className="titulo-sm">{s.title}</h3>
                <p className="text-papel/80">{s.text}</p>
              </div>
            </div>
            {i < processSteps.length - 1 && <span aria-hidden="true" className="ml-[1.5rem] h-12 w-px bg-papel/60 md:ml-[1.75rem]" />}
          </li>
        ))}
      </ol>
    </section>
  )
}
