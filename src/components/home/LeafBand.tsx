import { Link } from 'react-router-dom'
import { leafNutrients } from '@/data/formats-guide'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Reveal } from '@/components/ui/Reveal'

/** Franja sobre lo que aporta la hoja. Los nutrientes salen de la nota de Aprendé, sin cantidades. */
export function LeafBand() {
  return (
    <section className="relative isolate overflow-hidden seccion bg-tinta text-papel">
      <img src={asset('img/cultivo/secado.webp')} srcSet={srcSet('img/cultivo/secado.webp')} sizes={sizes.full} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-30" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_40%,rgba(31,77,54,.55),rgba(43,33,24,.92)_70%)]" />
      <div className="contenedor grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-end">
        <Reveal className="grid gap-5">
          <p className="rotulo !text-sol/80">La hoja</p>
          <h2 className="titulo-lg max-w-[14ch]">Chiquita, verde <em className="text-sol">y llena de cosas buenas</em></h2>
          <p className="max-w-[44ch] font-light text-papel/75">Es un alimento que suma nutrientes a tu día. No reemplaza una alimentación variada.</p>
          <Link to="/aprende" className="enlace w-fit text-papel hover:!text-sol">Qué es la moringa</Link>
        </Reveal>
        <ul className="flex flex-wrap gap-3 md:justify-end">
          {leafNutrients.map((n, i) => (
            <Reveal as="li" key={n} delay={i * 70} className="rounded-full border border-papel/25 px-5 py-3 font-serif text-xl italic backdrop-blur-sm md:text-2xl">
              {n}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
