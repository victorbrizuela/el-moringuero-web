import { asset, sizes, srcSet } from '@/lib/asset'
import { catalog } from '@/lib/catalog'
import { formats } from '@/data/taxonomy'
import { processSteps } from './Process'

/** Banda musgo con título grande, foto del campo y un recuadro redondeado con tres cifras. */
export function FieldToJar() {
  const formatCount = formats.filter((f) => f.id !== 'pack' && catalog.some((p) => p.format === f.id && p.availability !== 'coming-soon')).length
  const stats = [
    { value: String(catalog.filter((p) => p.availability !== 'coming-soon').length), unit: 'productos', text: 'Comprimidos, cápsulas, polvo, hoja y packs para los que la toman todos los días.' },
    { value: String(formatCount), unit: 'formatos', text: 'La misma hoja para tomar con agua, sumar a un batido o agregar al mate.' },
    { value: String(processSteps.length), unit: 'pasos', text: 'Cultivo, cosecha, secado y envasado. Los cuatro los hacemos nosotros.' },
  ]
  return (
    <section className="seccion bg-musgo text-papel">
      <div className="contenedor grid gap-10">
        <div className="grid justify-items-center gap-3 text-center">
          <p className="rotulo !text-papel">Del campo al frasco</p>
          <h2 className="titulo-xl max-w-[22ch] !text-[clamp(2.2rem,5vw,4.2rem)]">Moringa de Misiones, sin intermediarios</h2>
        </div>
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-14">
          <div className="foto-ambiente aspect-[4/3]">
            <img src={asset('img/cultivo/surcos.webp')} srcSet={srcSet('img/cultivo/surcos.webp')} sizes={sizes.half} alt="Surcos de moringa en el campo" loading="lazy" />
          </div>
          <dl className="divide-y divide-papel/60 rounded-[1.6rem] border border-papel/60">
            {stats.map((s) => (
              <div key={s.unit} className="grid grid-cols-[7.5rem_1fr] items-center gap-5 px-6 py-6 md:grid-cols-[9rem_1fr]">
                <dt className="grid justify-items-center">
                  <span className="cifra font-serif text-5xl tracking-[0.08em] md:text-6xl">{s.value}</span>
                  <span className="mt-1 text-[0.72rem] font-bold tracking-[0.3em] uppercase">{s.unit}</span>
                </dt>
                <dd className="text-[0.95rem] text-papel/90">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
