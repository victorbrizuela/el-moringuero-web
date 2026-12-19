import { ValueOrPending } from './Pending'
import { Icon } from './Icon'

/** Lista desplegable: título en negrita, flecha a la derecha y una línea fina entre ítems. */
export function Accordion({ items, firstOpen = false }: { items: { q: string; a: string }[]; firstOpen?: boolean }) {
  return (
    <div className="divide-y divide-tinta/25 border-b border-tinta/25">
      {items.map((item, i) => (
        <details key={item.q} className="group" open={firstOpen && i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.08rem] font-bold [&::-webkit-details-marker]:hidden">
            {item.q}
            <Icon name="down" className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <p className="max-w-[62ch] pb-6 text-suave"><ValueOrPending value={item.a} label="respuesta a confirmar" /></p>
        </details>
      ))}
    </div>
  )
}
