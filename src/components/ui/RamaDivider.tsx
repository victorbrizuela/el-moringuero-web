import { useEffect, useRef, useState } from 'react'
import { HojaCompuesta, type Hoja } from './HojaMoringa'

/**
 * Separador con una rama de moringa que se dibuja al entrar en pantalla.
 * Es la versión corta de la rama del costado, y la única que se ve en celular.
 */
const yTallo = (x: number) => 58 + Math.sin(x / 46) * 5
const tallo = Array.from({ length: 29 }, (_, i) => 10 + i * 10).map((x, i) => `${i ? 'L' : 'M'}${x} ${yTallo(x).toFixed(1)}`).join(' ')
const hojas: Hoja[] = [34, 66, 98, 130, 162, 194, 226, 258].map((x, i) => {
  const lado = (i % 2 === 0 ? -1 : 1) as 1 | -1
  return { x, y: yTallo(x), angulo: lado === -1 ? 38 : 142, escala: 0.78 + ((i * 7) % 3) * 0.07, lado }
})

export function RamaDivider({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setVisible(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setVisible(true)
        io.disconnect()
      }
    }, { rootMargin: '0px 0px -10% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 300 116" className={`rama-divisor mx-auto block h-auto w-[14rem] overflow-visible md:w-[18rem] ${visible ? 'rama-divisor-visible' : ''} ${className}`}>
      <path d={tallo} pathLength={1} className="rama-tallo rama-divisor-tallo" />
      {hojas.map((h, i) => (
        <g key={h.x} style={{ ['--retraso' as string]: `${250 + i * 110}ms` }}>
          <HojaCompuesta h={h} visible={visible} />
        </g>
      ))}
    </svg>
  )
}
