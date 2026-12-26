/**
 * Hoja de moringa en SVG, compartida por la rama del costado y los separadores.
 *
 * Cada hoja es una ramita calcada de una foto real (ver ramitaCalcada.ts): el eje y los
 * folíolos en dos tonos, así cada hoja de la rama son solo tres elementos.
 */
import { RAMITA } from './ramitaCalcada'

export type Hoja = { x: number; y: number; angulo: number; escala: number; lado: 1 | -1 }

export const HOJA = RAMITA

/** Hoja compuesta ubicada en una rama. `tamano` multiplica la escala propia de la hoja (la rama del costado la usa más grande). */
export function HojaCompuesta({ h, visible, tamano = 0.62 }: { h: Hoja; visible: boolean; tamano?: number }) {
  return (
    <g transform={`translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) rotate(${h.angulo.toFixed(1)}) scale(${(h.escala * tamano).toFixed(2)})`}>
      <g className={`rama-hoja${visible ? ' rama-hoja-visible' : ''}`}>
        <path d={HOJA.raquis} className="rama-raquis" />
        <path d={HOJA.tonoA} className="rama-foliolo" />
        <path d={HOJA.tonoB} className="rama-foliolo rama-foliolo-b" />
      </g>
    </g>
  )
}
