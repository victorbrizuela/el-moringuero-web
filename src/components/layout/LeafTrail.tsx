import { useEffect, useRef, useState } from 'react'

/**
 * Rama de moringa que acompaña al bajar por la página, en el margen derecho.
 * Es un SVG generado según el alto de la página: un tallo fino que ondula y, cada tanto,
 * una hoja compuesta (folíolos en pares, como la hoja real de moringa).
 * El tallo se va dibujando con el scroll y las hojas aparecen cuando el tallo llega a ellas.
 * Queda detrás de las secciones: las bandas con fondo la tapan y reaparece en las claras.
 * Solo en pantallas anchas (hay margen libre) y sin animación si se pide movimiento reducido.
 */

type Hoja = { x: number; y: number; angulo: number; escala: number; lado: 1 | -1 }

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

/** Pinna: un raquis corto con pares de folíolos redondeados y uno en la punta, como la hoja de moringa. */
function Pinna({ largo, pares, angulo, x, y, tono }: { largo: number; pares: number; angulo: number; x: number; y: number; tono: number }) {
  const folios = []
  for (let i = 1; i <= pares; i++) {
    const t = (i / (pares + 0.6)) * largo
    folios.push(
      <ellipse key={`i${i}`} cx={-3.4} cy={-t} rx={3.3} ry={2.35} transform={`rotate(-24 -3.4 ${-t})`} />,
      <ellipse key={`d${i}`} cx={3.4} cy={-t} rx={3.3} ry={2.35} transform={`rotate(24 3.4 ${-t})`} />,
    )
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${angulo})`} style={{ fillOpacity: tono }}>
      <path d={`M0 0 L0 ${-largo}`} className="rama-raquis" />
      {folios}
      <ellipse cx={0} cy={-largo - 2.4} rx={2.4} ry={3.2} />
    </g>
  )
}

/** Hoja compuesta: un pecíolo con dos pinnas a los lados y una en la punta. */
function HojaCompuesta({ h, visible }: { h: Hoja; visible: boolean }) {
  const tono = 0.2 + (h.escala - 0.82) * 0.5
  return (
    <g transform={`translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) rotate(${h.angulo.toFixed(1)}) scale(${(h.escala * 1.2).toFixed(2)})`}>
      <g className={`rama-hoja${visible ? ' rama-hoja-visible' : ''}`}>
        <path d="M0 0 Q 1.5 -22 0 -44" className="rama-raquis" />
        <Pinna x={0} y={-15} angulo={-58} largo={15} pares={2} tono={tono} />
        <Pinna x={0} y={-15} angulo={58} largo={15} pares={2} tono={tono + 0.05} />
        <Pinna x={0} y={-30} angulo={-46} largo={12} pares={2} tono={tono + 0.04} />
        <Pinna x={0} y={-30} angulo={46} largo={12} pares={2} tono={tono} />
        <Pinna x={0} y={-44} angulo={0} largo={11} pares={2} tono={tono + 0.06} />
      </g>
    </g>
  )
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
        <HojaCompuesta key={h.y} h={h} visible={h.y < puntaY} />
      ))}
    </svg>
  )
}
