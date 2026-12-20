/**
 * Año del campo en una franja: meses de corte (octubre a junio) y descanso de invierno (julio a septiembre).
 * El dato sale de farmFacts en src/data/about.ts (fuente: Canal 12 Misiones, ver FUENTES-NOSOTROS.md).
 */
const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
const descanso = new Set([6, 7, 8])

export function HarvestCalendar() {
  return (
    <figure className="grid gap-4">
      <ol className="grid grid-cols-12 gap-1" aria-label="Meses del año en el campo">
        {meses.map((m, i) => {
          const corta = !descanso.has(i)
          return (
            <li key={m} className="grid gap-2 text-center">
              <span
                aria-hidden="true"
                className={`h-10 rounded-md md:h-12 ${corta ? 'bg-[color-mix(in_oklab,var(--color-verde)_80%,var(--color-lima))]' : 'border border-dashed border-tinta/35 bg-papel'}`}
              />
              <span className="text-[.68rem] font-bold tracking-[.06em] uppercase sm:text-[.78rem]">
                <span aria-hidden="true" className="sm:hidden">{m[0]}</span>
                <span className="max-sm:sr-only">{m}</span>
                <span className="sr-only">{corta ? ', meses de corte' : ', descanso'}</span>
              </span>
            </li>
          )
        })}
      </ol>
      <figcaption className="flex flex-wrap gap-x-6 gap-y-2 text-[.92rem] text-suave">
        <span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-[color-mix(in_oklab,var(--color-verde)_80%,var(--color-lima))]" />Cortamos la rama, de 5 a 8 veces por temporada</span>
        <span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm border border-dashed border-tinta/50" />En invierno la planta descansa</span>
      </figcaption>
    </figure>
  )
}
