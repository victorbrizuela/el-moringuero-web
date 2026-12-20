import { Icon, type IconName } from '@/components/ui/Icon'

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'basket', title: 'Elegí tus productos', text: 'Sumalos a tu pedido desde la tienda o desde cada ficha.' },
  { icon: 'chat', title: 'Envialo por WhatsApp', text: 'El mensaje se arma solo, con el detalle, el medio de pago y el total.' },
  { icon: 'truck', title: 'Coordinamos la entrega', text: 'Hacemos envíos a todo el país. También podés retirar en Posadas.' },
]

/** Cómo se compra, en tres pasos con íconos en círculos lima. */
export function HowToBuy() {
  return (
    <section aria-labelledby="como-comprar" className="grid justify-items-center gap-10 bg-arena px-6 py-14 text-center md:px-10 md:py-16">
      <h2 id="como-comprar" className="titulo-md">Cómo comprar</h2>
      <ol className="grid w-full max-w-4xl gap-10 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="grid justify-items-center gap-3">
            <span className="grid size-24 place-items-center rounded-full bg-lima-suave text-verde"><Icon name={s.icon} className="size-14" /></span>
            <p className="rotulo !text-[0.75rem]">Paso {i + 1}</p>
            <h3 className="text-[1.1rem] font-bold">{s.title}</h3>
            <p className="max-w-[28ch] text-suave">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
