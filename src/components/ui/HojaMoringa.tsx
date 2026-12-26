/**
 * Hoja de moringa dibujada en SVG, compartida por la rama del costado y los separadores.
 *
 * La hoja real es compuesta: un raquis largo y algo curvo con pinnas opuestas a los lados,
 * y cada pinna lleva pares de folíolos ovalados (más anchos hacia la punta) y uno terminal.
 * La geometría se calcula una sola vez y se guarda como tres trazos: el raquis con sus pinnas
 * y los folíolos en dos tonos, así cada hoja de la rama son solo tres elementos.
 */

export type Hoja = { x: number; y: number; angulo: number; escala: number; lado: 1 | -1 }

type P = [number, number]
const rot = ([x, y]: P, a: number): P => {
  const r = (a * Math.PI) / 180
  return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]
}
const mas = ([x, y]: P, [dx, dy]: P): P => [x + dx, y + dy]
const f = (n: number) => n.toFixed(2)

/** Folíolo elíptico, apenas más ancho hacia la punta, que es redondeada. Sin girar apunta hacia arriba (y negativa). */
function foliolo(base: P, angulo: number, largo: number, ancho: number): string {
  const w = ancho / 2
  const forma: P[] = [
    [0, 0],
    [w * 0.62, -largo * 0.04], [w * 1.04, -largo * 0.34], [w * 1.0, -largo * 0.62],
    [w * 0.94, -largo * 1.02], [-w * 0.94, -largo * 1.02], [-w * 1.0, -largo * 0.62],
    [-w * 1.04, -largo * 0.34], [-w * 0.62, -largo * 0.04], [0, 0],
  ]
  const [p0, ...resto] = forma.map((p) => mas(rot(p, angulo), base))
  let d = `M${f(p0[0])} ${f(p0[1])}`
  for (let i = 0; i < resto.length; i += 3) {
    const [a, b, c] = resto.slice(i, i + 3)
    d += `C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])}`
  }
  return d + 'Z'
}

/** Arma la hoja entera en coordenadas propias: la base del pecíolo en (0,0) y la punta hacia arriba. */
function armarHoja() {
  const raquis: string[] = []
  const tonoA: string[] = []
  const tonoB: string[] = []
  // Raquis principal: largo y apenas curvo.
  const largo = 110
  const punto = (t: number): P => [Math.sin(t * Math.PI) * 4.5, -largo * t]
  const punta = punto(1)
  raquis.push(`M0 0 Q 9 ${f(-largo / 2)} ${f(punta[0])} ${f(punta[1])}`)

  // Una pinna: su eje, pares de folíolos inclinados hacia la punta y uno terminal.
  const pinna = (base: P, angulo: number, largoPinna: number, pares: number, n: number) => {
    const fin = mas(base, rot([0, -largoPinna], angulo))
    raquis.push(`M${f(base[0])} ${f(base[1])} L${f(fin[0])} ${f(fin[1])}`)
    for (let i = 1; i <= pares; i++) {
      // Pares repartidos a lo largo de la pinna, con un pequeño peciolulo antes de cada folíolo.
      const t = 0.2 + (0.72 * (i - 1)) / Math.max(1, pares)
      const sobre = mas(base, rot([0, -largoPinna * t], angulo))
      const tam = 7.4
      const izq = foliolo(mas(sobre, rot([-1.1, 0], angulo)), angulo - 56, tam, tam * 0.7)
      const der = foliolo(mas(sobre, rot([1.1, 0], angulo)), angulo + 56, tam, tam * 0.7)
      // Los dos tonos se alternan para que la hoja no se vea plana.
      if ((i + n) % 2) { tonoA.push(izq); tonoB.push(der) } else { tonoB.push(izq); tonoA.push(der) }
    }
    ;(n % 2 ? tonoA : tonoB).push(foliolo(fin, angulo, 7.6, 5.4))
  }

  // Pinnas opuestas, más largas abajo y más cortas hacia la punta.
  const pinnas = [
    { t: 0.12, largo: 40, angulo: 72, pares: 5 },
    { t: 0.32, largo: 37, angulo: 64, pares: 5 },
    { t: 0.52, largo: 31, angulo: 56, pares: 4 },
    { t: 0.7, largo: 24, angulo: 48, pares: 3 },
    { t: 0.85, largo: 16, angulo: 40, pares: 2 },
  ]
  pinnas.forEach((p, n) => {
    const base = punto(p.t)
    pinna(base, -p.angulo, p.largo, p.pares, n)
    pinna(base, p.angulo, p.largo, p.pares, n + 1)
  })
  pinna(punta, 0, 12, 1, 0)
  return { raquis: raquis.join(' '), tonoA: tonoA.join(' '), tonoB: tonoB.join(' ') }
}

export const HOJA = armarHoja()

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
