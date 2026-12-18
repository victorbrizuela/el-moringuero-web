import { site } from '@/config/site'

/** Marca visible de un dato que falta confirmar. Se apaga con site.showPending. */
export function Pending({ label = 'a confirmar' }: { label?: string }) {
  if (!site.showPending) return null
  return <span className="pendiente" title="Dato a confirmar">{label}</span>
}

/** Muestra el valor, o la marca de pendiente si está vacío. */
export function ValueOrPending({ value, label }: { value: string | null | undefined; label?: string }) {
  return value ? <>{value}</> : <Pending label={label} />
}
