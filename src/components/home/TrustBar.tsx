import { Icon, type IconName } from '@/components/ui/Icon'

const items: { icon: IconName; title: string; text: string }[] = [
  { icon: 'leaf', title: 'Cultivo propio', text: 'Nuestro campo en Olegario Víctor Andrade' },
  { icon: 'sun', title: 'Secado a la sombra', text: 'Las ramas se secan colgadas en invernadero' },
  { icon: 'seal', title: 'RNE y RNPA', text: 'Cada producto con su registro a la vista' },
  { icon: 'truck', title: 'A todo el país', text: 'Retiro en Posadas o envío por Mercado Libre' },
]

export function TrustBar() {
  return (
    <section aria-label="Por qué El Moringuero" className="border-b border-linea bg-papel">
      <ul className="contenedor grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
        {items.map((it) => (
          <li key={it.title} className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-arena text-verde"><Icon name={it.icon} /></span>
            <div>
              <p className="font-medium leading-snug">{it.title}</p>
              <p className="text-sm leading-snug text-suave">{it.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
