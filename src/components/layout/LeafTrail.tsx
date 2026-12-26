import { useEffect, useRef, useState } from 'react'
import { HojaCompuesta, type Hoja } from '@/components/ui/HojaMoringa'

/**
 * Rama de moringa que acompaña al bajar por la página, en el margen derecho.
 * Es un SVG generado según el alto de la página: un tallo fino que ondula y, cada tanto,
 * una hoja compuesta de moringa: raquis con pinnas opuestas y folíolos ovalados en pares.
 * El tallo se va dibujando con el scroll y las hojas aparecen cuando el tallo llega a ellas.
 * Queda detrás de las secciones: las bandas con fondo la tapan y reaparece en las claras.
 * Solo en pantallas anchas (hay margen libre) y sin animación si se pide movimiento reducido.
 */

const ANCHO = 96
const PASO = 210 // distancia vertical entre hojas
const X0 = 58

function tallo(alto: number) {
  const puntos: string[] = []
  for (let y = 0; y <= alto; y += 12) {
    const x = X0 + Math.sin(y / 230) * 11 + Math.sin(y / 71) * 2.5
    puntos.push(`${y === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y}`)
  }
  return puntos.join(' ')
}

function hojas(alto: number): Hoja[] {
  const lista: Hoja[] = []
  let lado: 1 | -1 = 1
  for (let y = 70; y < alto - 40; y += PASO + Math.sin(y) * 14) {
    const x = X0 + Math.sin(y / 230) * 11 + Math.sin(y / 71) * 2.5
    // pseudoaleatorio estable: la misma página siempre dibuja la misma rama
    const r = Math.abs(Math.sin(y * 12.9898) * 43758.5453) % 1
    lista.push({ x, y, angulo: lado * (38 + r * 22), escala: 0.82 + r * 0.3, lado })
    lado = lado === 1 ? -1 : 1
  }
  return lista
}

export function LeafTrail() {
  const [alto, setAlto] = useState(0)
  const [avance, setAvance] = useState(0)
  const caminoRef = useRef<SVGPathElement>(null)
  const [largo, setLargo] = useState(0)

  // Alto de la página: se mide al cargar y cada vez que cambia (fotos que terminan de cargar, acordeones).
  useEffect(() => {
    const medir = () => setAlto(document.getElementById('contenido')?.scrollHeight ?? 0)
    medir()
    const ro = new ResizeObserver(medir)
    const main = document.getElementById('contenido')
    if (main) ro.observe(main)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (caminoRef.current) setLargo(caminoRef.current.getTotalLength())
  }, [alto])

  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (quieto) {
      setAvance(1)
      return
    }
    let pendiente = 0
    const actualizar = () => {
      pendiente = 0
      const main = document.getElementById('contenido')
      if (!main) return
      const arriba = main.getBoundingClientRect().top + window.scrollY
      // el tallo va un poco por delante de la mitad de la pantalla
      const punta = window.scrollY + window.innerHeight * 0.72 - arriba
      setAvance(Math.min(1, Math.max(0, punta / main.scrollHeight)))
    }
    const alMover = () => {
      if (!pendiente) pendiente = requestAnimationFrame(actualizar)
    }
    actualizar()
    window.addEventListener('scroll', alMover, { passive: true })
    window.addEventListener('resize', alMover)
    return () => {
      window.removeEventListener('scroll', alMover)
      window.removeEventListener('resize', alMover)
      if (pendiente) cancelAnimationFrame(pendiente)
    }
  }, [alto])

  if (alto < 800) return null
  const lista = hojas(alto)
  const puntaY = avance * alto

  return (
    <svg
      aria-hidden="true"
      className="rama pointer-events-none absolute top-0 -z-10 hidden min-[88rem]:block"
      width={ANCHO}
      height={alto}
      viewBox={`0 0 ${ANCHO} ${alto}`}
    >
      <path
        ref={caminoRef}
        d={tallo(alto)}
        className="rama-tallo"
        style={largo ? { strokeDasharray: largo, strokeDashoffset: largo * (1 - avance) } : undefined}
      />
      {lista.map((h) => (
        <HojaCompuesta key={h.y} h={h} visible={h.y < puntaY} tamano={1.05} />
      ))}
    </svg>
  )
}
