import { Reveal } from '@/components/ui/Reveal'
import { RamaDivider } from '@/components/ui/RamaDivider'
import { Link } from 'react-router-dom'
import { Icon, type IconName } from '@/components/ui/Icon'

const items: { icon: IconName; label: string }[] = [
  { icon: 'sprout', label: 'Cultivo propio' },
  { icon: 'chat', label: 'Pedidos por WhatsApp' },
  { icon: 'card', label: '5 % de descuento por transferencia' },
  { icon: 'truck', label: 'Envíos a todo el país' },
]

/** Banda arena con título centrado en dos líneas y cuatro íconos en círculos lima. */
export function BuyDirect() {
  return (
    <section className="seccion bg-arena">
      <div className="contenedor grid justify-items-center gap-12 text-center">
        <RamaDivider className="-mb-8" />
        <h2 className="titulo-md max-w-[30ch]">
          Comprá directo a quienes la cultivan
          <span className="mt-6 block text-[0.8em] leading-snug">Un 5 % menos pagando por transferencia,<br />y asesoramiento en cada pedido</span>
        </h2>
        <ul className="grid w-full max-w-5xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {items.map((it, i) => (
            <Reveal as="li" key={it.label} delay={i * 90} className="grid justify-items-center gap-4">
              <span className="grid size-24 place-items-center rounded-full bg-lima-suave text-verde md:size-28"><Icon name={it.icon} className="size-14 md:size-16" /></span>
              <span className="max-w-[14ch] text-[1.05rem] font-bold leading-snug">{it.label}</span>
            </Reveal>
          ))}
        </ul>
        <Link to="/tienda" className="btn btn-primario">Ir a la tienda</Link>
      </div>
    </section>
  )
}
