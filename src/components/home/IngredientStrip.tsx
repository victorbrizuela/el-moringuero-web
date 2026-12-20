import { Reveal } from '@/components/ui/Reveal'
import { RamaDivider } from '@/components/ui/RamaDivider'
import { Link } from 'react-router-dom'
import { ingredients } from '@/data/ingredients'
import { catalog } from '@/lib/catalog'
import { asset, srcSet } from '@/lib/asset'

/** Los ingredientes con foto, en círculos. Cada uno lleva a un producto que lo tiene, donde se explica qué aporta. */
export function IngredientStrip() {
  // Solo los ingredientes de productos que hoy se pueden comprar, con foto.
  const list = Object.values(ingredients).filter((i) => i.image && catalog.some((p) => p.ingredients.includes(i.id) && p.availability === 'available'))
  return (
    <section className="py-24 md:py-32">
      <div className="contenedor grid gap-14">
        <Reveal className="grid justify-items-center gap-4 text-center">
          <RamaDivider />
          <p className="rotulo">Qué hay en cada frasco</p>
          <h2 className="max-w-[18ch] font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.05]">Pocos ingredientes, cada uno con su porqué</h2>
        </Reveal>
        <ul className="grid grid-cols-3 gap-x-5 gap-y-10 md:grid-cols-6 md:gap-x-8">
          {list.map((ing, i) => {
            const product = catalog.find((p) => p.ingredients.includes(ing.id) && p.availability === 'available')
            return (
              <Reveal as="li" key={ing.id} delay={i * 80}>
                <Link to={product ? `/producto/${product.slug}` : '/tienda'} className="group grid justify-items-center gap-4 text-center">
                  <span className="foto-ambiente block aspect-square w-full rounded-full">
                    <img src={asset(ing.image!)} srcSet={srcSet(ing.image!)} sizes="(min-width: 768px) 12rem, 30vw" alt="" loading="lazy" className="transition-transform duration-700 group-hover:scale-[1.06]" />
                  </span>
                  <span className="font-serif text-[1.15rem] leading-tight group-hover:underline md:text-[1.35rem]">{ing.name}</span>
                </Link>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
