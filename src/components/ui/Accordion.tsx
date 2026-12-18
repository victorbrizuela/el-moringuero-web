import { ValueOrPending } from './Pending'
import { Icon } from './Icon'

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-linea border-y border-linea">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.05rem] font-medium [&::-webkit-details-marker]:hidden">
            {item.q}
            <Icon name="plus" className="size-5 shrink-0 text-suave transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="max-w-[62ch] pb-6 text-suave"><ValueOrPending value={item.a} label="respuesta a confirmar" /></p>
        </details>
      ))}
    </div>
  )
}
