import { useEffect, useRef, useState } from 'react'
import { HojaCompuesta, type Hoja } from '@/components/ui/HojaMoringa'

/**
 * Rama de moringa que acompaña al bajar por la página, en el margen derecho.
 * Es un SVG generado según el alto de la página: un tallo que ondula y se afina hacia la punta
 * y, cada tanto, una ramita de moringa calcada de una foto (ver HojaMoringa).
 * El tallo es más grueso que el eje de cada ramita, como en la planta. Se va descubriendo con el
 * scroll (una máscara con un trazo que avanza) y las ramitas aparecen cuando el tallo llega a ellas.
 * Queda detrás de las secciones: las bandas con fondo la tapan y reaparece en las claras.
 * Solo en pantallas anchas (hay margen libre) y sin animación si se pide movimiento reducido.
 */

const ANCHO = 96
const PASO = 210 // distancia vertical entre hojas
const X0 = 34 // tallo hacia la izquierda del SVG: deja lugar a las ramitas que salen hacia el borde

const GROSOR_BASE = 8 // ancho del tallo arriba, donde nace
const GROSOR_PUNTA = 4.6 // ancho al final de la página: sigue siendo más que el eje de una ramita

const xTallo = (y: number) => X0 + Math.sin(y / 230) * 11 + Math.sin(y / 71) * 2.5

/** Línea central del tallo: guía la máscara que lo va descubriendo. */
function eje(alto: number) {
  const puntos: string[] = []
  for (let y = 0; y <= alto; y += 12) puntos.push(`${y === 0 ? 'M' : 'L'}${xTallo(y).toFixed(1)} ${y}`)
  return puntos.join(' ')
}

/** Silueta del tallo: el eje con un ancho que baja de GROSOR_BASE a GROSOR_PUNTA. */
function tallo(alto: number) {
  const izq: string[] = []
  const der: string[] = []
  for (let y = 0; y <= alto; y += 12) {
    const medio = (GROSOR_BASE + (GROSOR_PUNTA - GROSOR_BASE) * (y / alto)) / 2
    const x = xTallo(y)
    izq.push(`${(x - medio).toFixed(1)} ${y}`)
    der.unshift(`${(x + medio).toFixed(1)} ${y}`)
  }
  return `M${izq.join(' L')} L${der.join(' L')}Z`
}

function hojas(alto: number): Hoja[] {
  const lista: Hoja[] = []
  let lado: 1 | -1 = 1
  for (let y = 70; y < alto - 40; y += PASO + Math.sin(y) * 14) {
    const x = xTallo(y)
    // pseudoaleatorio estable: la misma página siempre dibuja la misma rama
    const r = Math.abs(Math.sin(y * 12.9898) * 43758.5453) % 1
    // las de la derecha van más erguidas: del lado del borde de la pantalla hay menos lugar
    const angulo = lado === 1 ? 20 + r * 14 : -(38 + r * 22)
    lista.push({ x, y, angulo, escala: 0.82 + r * 0.3, lado })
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
      <mask id="rama-crece" maskUnits="userSpaceOnUse" x="0" y="0" width={ANCHO} height={alto}>
        <path
          ref={caminoRef}
          d={eje(alto)}
          fill="none"
          stroke="#fff"
          strokeWidth={GROSOR_BASE + 4}
          style={largo ? { strokeDasharray: largo, strokeDashoffset: largo * (1 - avance) } : undefined}
        />
      </mask>
      <path d={tallo(alto)} className="rama-tallo-lleno" mask="url(#rama-crece)" />
      {lista.map((h) => (
        <HojaCompuesta key={h.y} h={h} visible={h.y < puntaY} tamano={1.05} />
      ))}
    </svg>
  )
}
