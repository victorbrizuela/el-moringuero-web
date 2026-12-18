import { Icon, type IconName } from '@/components/ui/Icon'

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'bag', title: 'Armá tu pedido', text: 'Sumá los productos que quieras desde la tienda.' },
  { icon: 'chat', title: 'Mandalo por WhatsApp', text: 'El mensaje sale armado, con el detalle y el total.' },
  { icon: 'truck', title: 'Coordinamos la entrega', text: 'Envío o retiro en Posadas. Para el resto del país, por Mercado Libre.' },
]

/** Cómo se compra, en tres pasos. */
export function HowToBuy() {
  return (
    <section aria-labelledby="como-comprar" className="rounded-[var(--radius-tile)] bg-arena p-6 md:p-10">
      <h2 id="como-comprar" className="titulo-md mb-8">Cómo comprar</h2>
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="grid content-start gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-papel text-verde"><Icon name={s.icon} /></span>
              <span className="font-serif text-lg text-suave">Paso {i + 1}</span>
            </div>
            <h3 className="font-medium">{s.title}</h3>
            <p className="text-sm text-suave">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
