import { Reveal } from '@/components/ui/Reveal'
import { RamaDivider } from '@/components/ui/RamaDivider'
import { Link } from 'react-router-dom'
import { ingredients } from '@/data/ingredients'
import { catalog } from '@/lib/catalog'
import { asset, srcSet } from '@/lib/asset'

/** Los ingredientes con foto, en círculos. Cada uno lleva a un producto que lo tiene, donde se explica qué aporta. */
export function IngredientStrip() {
  // Todos los ingredientes con foto que están en algún producto del catálogo, también los que todavía no están a la venta.
  const list = Object.values(ingredients).filter((i) => i.image && catalog.some((p) => p.ingredients.includes(i.id)))
  return (
    <section className="seccion">
      <div className="contenedor grid gap-14">
        <Reveal className="grid justify-items-center gap-4 text-center">
          <RamaDivider />
          <p className="rotulo">Qué hay en cada frasco</p>
          <h2 className="max-w-[18ch] titulo-editorial">Pocos ingredientes, cada uno con un propósito</h2>
        </Reveal>
        <ul className="grid grid-cols-3 gap-x-5 gap-y-10 md:grid-cols-6 md:gap-x-8">
          {list.map((ing, i) => {
            // Lleva a un producto que lo tiene, primero uno a la venta.
            const conIngrediente = catalog.filter((p) => p.ingredients.includes(ing.id))
            const product = conIngrediente.find((p) => p.availability === 'available') ?? conIngrediente[0]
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
