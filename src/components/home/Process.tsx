import { asset, sizes, srcSet } from '@/lib/asset'
import { Icon, type IconName } from '@/components/ui/Icon'

export const processSteps: { title: string; text: string; icon: IconName }[] = [
  { title: 'Cultivo en tierra colorada', text: 'Sin riego, con las lluvias de la región.', icon: 'sprout' },
  { title: 'Cosecha a mano', text: 'Se corta la rama entera y la planta vuelve a brotar.', icon: 'leaf' },
  { title: 'Secado natural', text: 'Secamos la hoja de manera natural, en invernadero.', icon: 'sun' },
  { title: 'Molienda y envasado', text: 'En planta propia, con RNE.', icon: 'jar' },
]

/** Los cuatro pasos sobre petróleo: foto a la izquierda, pasos con flechas a la derecha. */
export function Process() {
  return (
    <section className="grid bg-verde-oscuro text-papel md:grid-cols-2">
      <div className="foto-ambiente min-h-[22rem] md:min-h-full">
        <img src={asset('img/editorial/hojas-sol.webp')} srcSet={srcSet('img/editorial/hojas-sol.webp')} sizes={sizes.half} alt="Ramas de moringa al sol" loading="lazy" />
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
