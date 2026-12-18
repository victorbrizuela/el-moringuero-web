const words = ['Cultivada en Misiones', 'Secada a la sombra', 'Molida por nosotros', 'Con RNPA en cada frasco', 'Hecha en Olegario Víctor Andrade']

/** Franja con texto en movimiento lento. Se detiene si la persona pidió menos animación. */
export function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-linea bg-fondo py-5" aria-hidden="true">
      <div className="flex w-max animate-[desfile_40s_linear_infinite] motion-reduce:animate-none">
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <li key={i} className="flex items-center gap-8 px-4 font-serif text-2xl whitespace-nowrap text-suave italic md:text-3xl">
                {w}
                <span className="size-1.5 rounded-full bg-terracota/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
