/** Hoja compuesta de moringa dibujada en SVG, compartida por la rama del costado y los separadores. */

export type Hoja = { x: number; y: number; angulo: number; escala: number; lado: 1 | -1 }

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
export function HojaCompuesta({ h, visible }: { h: Hoja; visible: boolean }) {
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

