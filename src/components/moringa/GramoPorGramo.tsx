import { leafComparisons, leafNutrients } from '@/data/learn'
import { asset } from '@/lib/asset'
import { Reveal } from '@/components/ui/Reveal'

/**
 * "Gramo por gramo": cada comparación con dos barras a escala (la hoja de moringa y el alimento,
 * en el mismo peso) y abajo lo que tiene la hoja cada 100 g, con su fuente.
 */
export function GramoPorGramo() {
  return (
    <Reveal as="figure" className="grid gap-10 rounded-[var(--radius-tile)] bg-verde-oscuro p-6 text-papel md:p-12">
      <div className="grid gap-8">
        <figcaption className="grid content-start gap-4">
          <p className="rotulo text-lima">Gramo por gramo</p>
          <p className="max-w-[16ch] font-serif text-[2.1rem] leading-[1.1] md:text-[2.6rem]">Una hoja que rinde más que su peso</p>
          <p className="leading-relaxed text-papel/80">Al secarse, la hoja pierde el agua y concentra lo que tiene. Por eso, peso por peso, suma más minerales y proteína que alimentos que comemos todos los días.</p>
          <p className="text-[.85rem] text-papel/70">Cada par de barras compara el mismo peso: 100 g de hoja seca y 100 g del alimento.</p>
        </figcaption>
        <ul className="grid content-start">
          {leafComparisons.items.map((c) => (
            <li key={c.nutrient} className="grid grid-cols-[3.5rem_1fr] items-center gap-x-4 border-b border-papel/10 py-4 first:pt-0 md:grid-cols-[4.5rem_6rem_1fr]">
              <img src={asset(c.image)} alt={c.food} loading="lazy" className="size-14 rounded-full object-cover ring-2 ring-lima/25 md:size-[4.5rem]" />
              <p className="font-serif text-[2.4rem] leading-none text-lima md:text-[3.2rem]">{c.times}<span className="text-[.5em]">×</span></p>
              <div className="col-span-2 mt-3 grid gap-2 md:col-span-1 md:mt-0">
                <p><span className="font-bold">{c.nutrient}</span> <span className="text-[.92rem] text-papel/75">{c.against}</span></p>
                <Barra etiqueta="Moringa" ancho={100} color="bg-lima" />
                <Barra etiqueta={c.food} ancho={100 / c.times} color="bg-papel" />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-5 border-t border-papel/15 pt-8">
        <p className="font-serif text-[1.5rem]">Lo que tiene cada 100 g de hoja seca</p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {leafNutrients.items.slice(0, 6).map((n) => (
            <li key={n.name} className="rounded-2xl bg-papel/[.06] px-4 py-4">
              <p className="font-serif text-[1.8rem] leading-none">{n.value.replace(/ (\S+)$/, '')}<span className="ml-1 text-[1rem] text-lima-suave">{n.value.split(' ').pop()}</span></p>
              <p className="mt-1.5 text-[.88rem] text-papel/75">{n.name}</p>
            </li>
          ))}
        </ul>
        <p className="flex flex-wrap items-center gap-3 text-[.8rem] text-papel/65">
          {!leafComparisons.verified && <span className="rounded-full bg-pendiente px-2.5 py-1 text-[.7rem] font-bold uppercase tracking-wider text-[#6b5a00]">Comparaciones a verificar</span>}
          <span>Valores por 100 g: <a href={leafNutrients.source.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-papel">{leafNutrients.source.label}</a>.</span>
        </p>
      </div>
    </Reveal>
  )
}

function Barra({ etiqueta, ancho, color }: { etiqueta: string; ancho: number; color: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
      <span className="text-[.8rem] text-papel/75">{etiqueta}</span>
      <span className="relative h-3 rounded-full bg-papel/[.08]">
        <span className={`absolute inset-y-0 left-0 min-w-3 rounded-full ${color}`} style={{ width: `${ancho}%` }} />
      </span>
    </div>
  )
}
