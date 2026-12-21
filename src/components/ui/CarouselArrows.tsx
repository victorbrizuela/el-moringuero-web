import { Icon } from '@/components/ui/Icon'

/** Par de flechas redondas para un carrusel. Se apagan cuando no hay más tarjetas hacia ese lado. */
export function CarouselArrows({ move, canPrev, canNext, dark = false }: { move: (dir: 1 | -1) => void; canPrev: boolean; canNext: boolean; dark?: boolean }) {
  const base = `grid size-11 place-items-center rounded-full border transition-colors disabled:cursor-default disabled:opacity-30 ${dark ? 'border-papel/30 text-papel enabled:hover:bg-papel/10' : 'border-tinta/20 bg-fondo enabled:hover:bg-arena'}`
  return (
    <div className="flex gap-2">
      <button type="button" onClick={() => move(-1)} disabled={!canPrev} className={base} aria-label="Anteriores"><Icon name="left" /></button>
      <button type="button" onClick={() => move(1)} disabled={!canNext} className={base} aria-label="Siguientes"><Icon name="right" /></button>
    </div>
  )
}
