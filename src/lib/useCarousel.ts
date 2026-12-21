import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Lógica compartida de los carruseles: avanza de a una tarjeta y avisa si se puede
 * seguir hacia cada lado, para apagar la flecha correspondiente en los extremos.
 */
export function useCarousel<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  const move = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(el).columnGap) || 24
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + gap), behavior: 'smooth' })
  }

  return { ref, move, canPrev, canNext }
}
