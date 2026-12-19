import { Icon, type IconName } from '@/components/ui/Icon'
import { site } from '@/config/site'

const items: { icon: IconName; title: string; text: string }[] = [
  { icon: 'sprout', title: 'Cultivo propio', text: `Plantamos y cuidamos la moringa en nuestro campo de ${site.origin}.` },
  { icon: 'sun', title: 'Secado a la sombra', text: 'Las ramas se cuelgan dentro del invernadero hasta que la hoja queda seca.' },
  { icon: 'jar', title: 'Envasado por nosotros', text: 'Molemos la hoja y la envasamos. La moringa de cada pote creció en nuestro campo.' },
  { icon: 'seal', title: 'RNE y RNPA', text: `Cada producto tiene su RNPA y la empresa su RNE ${site.rne}, a la vista en la etiqueta.` },
]

/** Cuatro columnas centradas con ícono, título en negrita y una explicación corta. */
export function WhyUs() {
  return (
    <section className="seccion bg-arena">
      <div className="contenedor grid gap-12">
        <h2 className="titulo-lg text-center">Hecha por nosotros, de punta a punta</h2>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <li key={it.title} className="grid justify-items-center gap-4 text-center">
              <Icon name={it.icon} className="size-20 text-verde" />
              <h3 className="text-[1.2rem] font-bold">{it.title}</h3>
              <p className="max-w-[28ch] text-suave">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
