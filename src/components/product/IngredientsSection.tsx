import { getIngredient } from '@/data/ingredients'
import { asset, srcSet } from '@/lib/asset'
import { Icon } from '@/components/ui/Icon'
import type { Ingredient } from '@/types/ingredients'
import type { Product } from '@/types/catalog'

/** Foto del ingrediente solo. Mientras no haya foto, un recuadro arena con el nombre. */
function IngredientPhoto({ ingredient, large = false }: { ingredient: Ingredient; large?: boolean }) {
  const credit = large && ingredient.image ? ingredient.credit : undefined
  return (
    <figure className={`relative aspect-square overflow-hidden bg-arena ${large ? 'rounded-none md:aspect-auto md:h-full' : 'rounded-xl'}`}>
      {ingredient.image ? (
        <img
          src={asset(ingredient.image)}
          srcSet={srcSet(ingredient.image)}
          sizes={large ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 16rem, 7rem'}
          alt={ingredient.name}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      ) : ingredient.symbol ? (
        <div className="absolute inset-0 grid place-content-center bg-verde-oscuro text-center text-papel" aria-hidden="true">
          <span className={`font-serif leading-none ${large ? 'text-[9rem]' : 'text-[2.6rem] md:text-[4.5rem]'}`}>{ingredient.symbol}</span>
          <span className={`rotulo !text-lima ${large ? 'mt-4' : 'mt-1 !text-[0.6rem] md:!text-[0.7rem]'}`}>{ingredient.name}</span>
        </div>
      ) : (
        <div className="absolute inset-0 grid place-content-center gap-1 p-3 text-center" aria-hidden="true">
          <Icon name="sprout" className={`mx-auto text-dorado ${large ? 'size-10' : 'size-6 md:size-8'}`} />
          <span className={`font-serif leading-tight text-suave ${large ? 'text-3xl' : 'text-[0.95rem] md:text-xl'}`}>{ingredient.name}</span>
        </div>
      )}
      {credit && (
        <figcaption className="absolute right-0 bottom-0 max-w-full truncate rounded-tl-md bg-tinta/55 px-1.5 py-0.5 text-[0.6rem] leading-tight text-papel">
          <a href={credit.url} target="_blank" rel="noopener" className="hover:underline">Foto: {credit.author}, {credit.license}</a>
        </figcaption>
      )}
    </figure>
  )
}

/** Puntos desplegables: qué aporta, con la fuente debajo de cada texto. */
function IngredientPoints({ ingredient, firstOpen }: { ingredient: Ingredient; firstOpen?: boolean }) {
  if (ingredient.points.length === 0) return null
  return (
    <div className="divide-y divide-tinta/25 border-y border-tinta/25">
      {ingredient.points.map((point, i) => (
        <details key={point.title} className="group" open={firstOpen && i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.05rem] font-bold [&::-webkit-details-marker]:hidden">
            {point.title}
            <Icon name="down" className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="grid max-w-[60ch] gap-2 pb-5">
            <p className="text-suave">{point.text}</p>
            <p className="text-[0.82rem] text-suave">
              Fuente: <a href={point.source.url} target="_blank" rel="noopener" className="enlace">{point.source.label}</a>
            </p>
          </div>
        </details>
      ))}
    </div>
  )
}

/**
 * Qué tiene adentro cada producto: un ingrediente por fila, con su foto y lo que aporta.
 * Con un solo ingrediente se arma a dos columnas, foto a un lado y texto al otro.
 */
export function IngredientsSection({ product }: { product: Product }) {
  const list = product.ingredients.map(getIngredient)
  if (list.length === 0) return null

  if (list.length === 1) {
    const ingredient = list[0]
    return (
      <section className="grid bg-arena md:grid-cols-2" aria-labelledby="ingredientes">
        <div className="md:min-h-[34rem]">
          <IngredientPhoto ingredient={ingredient} large />
        </div>
        <div className="grid content-center gap-5 px-[clamp(1.25rem,5vw,5rem)] py-14 md:py-20">
          <p className="rotulo">Qué tiene adentro</p>
          <h2 id="ingredientes" className="titulo-lg">{ingredient.question}</h2>
          <p className="bajada max-w-[46ch]">{ingredient.intro}</p>
          <IngredientPoints ingredient={ingredient} firstOpen />
        </div>
      </section>
    )
  }

  return (
    <section className="seccion bg-arena" aria-labelledby="ingredientes">
      <div className="contenedor grid gap-10 md:gap-14">
        <div className="grid gap-3">
          <p className="rotulo">Qué tiene adentro</p>
          <h2 id="ingredientes" className="titulo-lg">Lo que aporta cada ingrediente</h2>
        </div>
        <ul className="grid gap-x-14 gap-y-10 lg:grid-cols-2">
          {list.map((ingredient) => (
            <li key={ingredient.id} className="grid grid-cols-[6.5rem_1fr] gap-x-5 gap-y-4 md:grid-cols-[11rem_1fr] md:gap-x-8">
              <IngredientPhoto ingredient={ingredient} />
              <div className="grid content-start gap-1.5">
                <h3 className="titulo-sm">{ingredient.name}</h3>
                <p className="text-[0.85rem] tracking-[0.08em] text-suave uppercase">{ingredient.detail}</p>
                <p className="mt-1">{ingredient.intro}</p>
                {ingredient.image && ingredient.credit && (
                  <p className="text-[0.75rem] text-suave">
                    Foto: <a href={ingredient.credit.url} target="_blank" rel="noopener" className="hover:underline">{ingredient.credit.author}, {ingredient.credit.license}</a>
                  </p>
                )}
              </div>
              <div className="col-span-2 md:col-span-1 md:col-start-2">
                <IngredientPoints ingredient={ingredient} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
