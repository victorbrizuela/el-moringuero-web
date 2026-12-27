import { Icon, type IconName } from '@/components/ui/Icon'

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'card', title: 'Pagá como prefieras', text: 'Mercado Pago, con tarjeta o dinero en cuenta, o transferencia con 5 % de descuento.' },
  { icon: 'truck', title: 'Envíos a todo el país', text: 'Te lo mandamos a tu casa, o lo retirás en Posadas.' },
  { icon: 'chat', title: 'Te asesoramos', text: 'Si no sabés qué elegir, escribinos por WhatsApp.' },
]

/** Lo que hay que saber para comprar, en tres puntos con íconos en círculos lima. En el celular, en filas con el ícono a la izquierda. */
export function HowToBuy() {
  return (
    <section aria-labelledby="como-comprar" className="grid justify-items-center gap-10 bg-arena px-6 py-14 text-center md:px-10 md:py-16">
      <h2 id="como-comprar" className="sr-only">Cómo comprar</h2>
      <ol className="grid w-full max-w-4xl gap-7 md:grid-cols-3 md:gap-10">
        {steps.map((s) => (
          <li key={s.title} className="grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-1 text-left md:grid-cols-1 md:justify-items-center md:gap-3 md:text-center">
            <span className="row-span-3 grid size-[4.5rem] place-items-center rounded-full bg-lima-suave text-verde md:row-span-1 md:size-24"><Icon name={s.icon} className="size-9 md:size-14" /></span>
            <h3 className="text-[1.1rem] font-bold">{s.title}</h3>
            <p className="max-w-[28ch] text-suave">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
