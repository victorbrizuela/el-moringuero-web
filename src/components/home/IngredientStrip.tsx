import { Link } from 'react-router-dom'
import { ingredients } from '@/data/ingredients'
import { catalog } from '@/lib/catalog'
import { asset, srcSet } from '@/lib/asset'
import { PhotoCredits } from '@/components/ui/PhotoCredits'

/** Los ingredientes con foto, en círculos. Cada uno lleva a un producto que lo tiene, donde se explica qué aporta. */
export function IngredientStrip() {
  const list = Object.values(ingredients).filter((i) => i.image)
  return (
    <section className="seccion bg-arena">
      <div className="contenedor grid gap-10">
        <div className="grid justify-items-center gap-3 text-center">
          <p className="rotulo">Qué hay en cada frasco</p>
          <h2 className="titulo-lg max-w-[22ch]">Pocos ingredientes, y cada uno con su porqué</h2>
          <p className="max-w-[52ch] text-suave">En cada producto te contamos qué aporta cada ingrediente y en qué fuente se apoya.</p>
        </div>
        <ul className="grid grid-cols-3 gap-x-4 gap-y-8 md:grid-cols-6">
          {list.map((ing) => {
            const product = catalog.find((p) => p.ingredients.includes(ing.id) && p.availability === 'available')
            return (
              <li key={ing.id}>
                <Link to={product ? `/producto/${product.slug}` : '/tienda'} className="group grid justify-items-center gap-3 text-center">
                  <span className="foto-ambiente block aspect-square w-full max-w-[9.5rem] rounded-full">
                    <img src={asset(ing.image!)} srcSet={srcSet(ing.image!)} sizes="(min-width: 768px) 10rem, 30vw" alt="" loading="lazy" className="transition-transform duration-700 group-hover:scale-[1.06]" />
                  </span>
                  <span className="font-serif text-[1.15rem] leading-tight group-hover:underline md:text-[1.3rem]">{ing.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
        <PhotoCredits ids={list.map((i) => i.id)} className="text-center" />
      </div>
    </section>
  )
}
