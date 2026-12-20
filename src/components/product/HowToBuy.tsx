import { Icon, type IconName } from '@/components/ui/Icon'

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'basket', title: 'Elegí tus productos', text: 'Sumalos a tu pedido desde la tienda o desde cada ficha.' },
  { icon: 'chat', title: 'Envialo por WhatsApp', text: 'El mensaje se arma solo, con el detalle, el medio de pago y el total.' },
  { icon: 'truck', title: 'Coordinamos la entrega', text: 'Hacemos envíos a todo el país. También podés retirar en Posadas.' },
]

/** Cómo se compra, en tres pasos con íconos en círculos lima. En el celular, en filas con el ícono a la izquierda. */
export function HowToBuy() {
  return (
    <section aria-labelledby="como-comprar" className="grid justify-items-center gap-10 bg-arena px-6 py-14 text-center md:px-10 md:py-16">
      <h2 id="como-comprar" className="titulo-md">Cómo comprar</h2>
      <ol className="grid w-full max-w-4xl gap-7 md:grid-cols-3 md:gap-10">
        {steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-1 text-left md:grid-cols-1 md:justify-items-center md:gap-3 md:text-center">
            <span className="row-span-3 grid size-[4.5rem] place-items-center rounded-full bg-lima-suave text-verde md:row-span-1 md:size-24"><Icon name={s.icon} className="size-9 md:size-14" /></span>
            <p className="rotulo !text-[0.75rem]">Paso {i + 1}</p>
            <h3 className="text-[1.1rem] font-bold">{s.title}</h3>
            <p className="max-w-[28ch] text-suave">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
