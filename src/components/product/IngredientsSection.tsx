import { Reveal } from '@/components/ui/Reveal'
import { getIngredient } from '@/data/ingredients'
import { asset, srcSet } from '@/lib/asset'
import { Icon } from '@/components/ui/Icon'
import type { Ingredient } from '@/types/ingredients'
import type { Product } from '@/types/catalog'

/** Foto del ingrediente solo. Mientras no haya foto, un recuadro arena con el nombre. */
function IngredientPhoto({ ingredient, large = false }: { ingredient: Ingredient; large?: boolean }) {
  const credit = large && ingredient.image ? ingredient.credit : undefined
  return (
    <figure className={`relative overflow-hidden bg-arena ${large ? 'size-full' : 'aspect-square rounded-xl'}`}>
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

/** Un ingrediente por fila: foto grande de un lado y, del otro, nombre, presentación y lo que aporta. */
function IngredientRow({ ingredient, flip, heading }: { ingredient: Ingredient; flip: boolean; heading?: string }) {
  return (
    <div className="grid md:grid-cols-2">
      <div className={`aspect-[4/3] md:aspect-auto md:min-h-[38rem] ${flip ? 'md:order-2' : ''}`}>
        <IngredientPhoto ingredient={ingredient} large />
      </div>
      <Reveal className="grid content-center gap-5 px-[clamp(1.25rem,6vw,7rem)] py-12 md:py-20">
        {heading ? (
          <>
            <p className="rotulo">Qué tiene adentro</p>
            <h2 id="ingredientes" className="max-w-[14ch] font-serif text-[clamp(2.3rem,4.2vw,3.6rem)] leading-[1.05]">{heading}</h2>
          </>
        ) : (
          <div className="grid gap-2">
            <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]">{ingredient.name}</h3>
            <p className="text-[0.85rem] tracking-[0.12em] text-suave uppercase">{ingredient.detail}</p>
          </div>
        )}
        <p className="bajada max-w-[44ch]">{ingredient.intro}</p>
        {ingredient.image && ingredient.credit && (
          <p className="text-[0.75rem] text-suave">
            Foto: <a href={ingredient.credit.url} target="_blank" rel="noopener" className="hover:underline">{ingredient.credit.author}, {ingredient.credit.license}</a>
          </p>
        )}
        <div className="max-w-[40rem]"><IngredientPoints ingredient={ingredient} firstOpen /></div>
      </Reveal>
    </div>
  )
}

/**
 * Qué tiene adentro cada producto: un ingrediente por fila, con su foto grande y lo que aporta,
 * alternando el lado de la foto como en la referencia de diseño. En el celular la foto va arriba.
 * Con un solo ingrediente, el título de la sección es la pregunta del ingrediente ("¿Por qué el magnesio?").
 */
export function IngredientsSection({ product }: { product: Product }) {
  const list = product.ingredients.map(getIngredient)
  if (list.length === 0) return null

  if (list.length === 1) {
    return (
      <section className="bg-arena" aria-labelledby="ingredientes">
        <IngredientRow ingredient={list[0]} flip={false} heading={list[0].question} />
      </section>
    )
  }

  return (
    <section className="bg-arena" aria-labelledby="ingredientes">
      <div className="contenedor grid gap-3 pt-20 pb-6 md:pt-28 md:pb-10">
        <p className="rotulo">Qué tiene adentro</p>
        <h2 id="ingredientes" className="font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.05]">Lo que aporta cada ingrediente</h2>
      </div>
      <div className="grid">
        {list.map((ingredient, i) => (
          <IngredientRow key={ingredient.id} ingredient={ingredient} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}
