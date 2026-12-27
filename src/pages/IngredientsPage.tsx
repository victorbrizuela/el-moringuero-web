import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ingredients } from '@/data/learn'
import { ingredients as fichaIngredientes } from '@/data/ingredients'
import { catalog } from '@/lib/catalog'
import { asset, srcSet } from '@/lib/asset'
import { PageHeader } from '@/components/ui/PageHeader'
import { usePageTitle } from '@/lib/usePageTitle'

const ingredientPhotos: Record<string, string | undefined> = Object.fromEntries(Object.values(fichaIngredientes).map((i) => [i.id, i.image]))

export function IngredientsPage() {
  // ?ingrediente=reishi abre la guía en ese ingrediente (se usa desde la tienda).
  const [params] = useSearchParams()
  const pedido = params.get('ingrediente')
  const [activeId, setActiveId] = useState(ingredients.some((i) => i.id === pedido) ? pedido! : ingredients[0].id)
  const active = ingredients.find((i) => i.id === activeId) ?? ingredients[0]
  // Los productos salen del catálogo: los que llevan este ingrediente, sin los packs.
  const idFicha = active.id === 'hibiscus' ? 'ibiscus' : active.id
  const conEste = catalog.filter((p) => p.format !== 'pack' && !/-x2$/.test(p.slug) && (p.ingredients as string[]).includes(idFicha))
  // Las tinturas van juntas en un solo enlace, para que la lista no se haga larga.
  const inProducts = conEste.filter((p) => p.format !== 'tintura')
  const tinturas = conEste.filter((p) => p.format === 'tintura')
  // La foto sale de la ficha de ingredientes (el hibiscus ahí se llama 'ibiscus').
  const foto = ingredientPhotos[active.id === 'hibiscus' ? 'ibiscus' : active.id]
  usePageTitle('Ingredientes', 'Qué es cada ingrediente de nuestros productos y para qué se usa: moringa, cúrcuma, jengibre, magnesio, hibiscus, hongos adaptógenos y más.')
  return (
    <>
    <PageHeader kicker="Ingredientes" title="Qué hay en cada frasco">
      Moringa, raíces, flores, minerales y hongos adaptógenos. Qué es cada uno y para qué se usa.
    </PageHeader>
    <section id="ingredientes" className="seccion pt-0 scroll-mt-24">
      <div className="contenedor">
        <div className="grid gap-8 md:grid-cols-[16rem_1fr]">
          <div role="group" aria-label="Ingredientes" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:flex-col md:overflow-visible">
            {ingredients.map((ing) => (
              <button key={ing.id} aria-pressed={ing.id === activeId} onClick={() => setActiveId(ing.id)} className={`flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left transition-colors md:rounded-xl ${ing.id === activeId ? 'bg-verde text-papel' : 'hover:bg-arena'}`}>
                <span className="size-3 shrink-0 rounded-full" style={{ background: ing.color }} />
                {ing.name}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="grid content-start gap-8 rounded-[var(--radius-tile)] bg-arena p-7 md:p-10">
            <div className="flex items-center justify-between gap-6">
              <div>
                <h2 className="titulo-md">{active.name}</h2>
                <p className="font-serif text-lg text-suave italic">{active.scientificName}</p>
              </div>
              {foto && (
                <span className="foto-ambiente block size-24 shrink-0 overflow-hidden rounded-full md:size-32">
                  <img key={foto} src={asset(foto)} srcSet={srcSet(foto)} sizes="8rem" alt="" className="size-full object-cover [animation:aparecer_.5s_ease]" />
                </span>
              )}
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="grid content-start gap-2">
                <h3 className="rotulo">Qué es</h3>
                <p>{active.whatItIs}</p>
              </div>
              <div className="grid content-start gap-2">
                <h3 className="rotulo">Para qué se usa</h3>
                <p>{active.use}</p>
                {active.source && <p className="text-[0.8rem] text-suave">Fuente: <a href={active.source.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-tinta">{active.source.label}</a></p>}
              </div>
            </div>
            {(inProducts.length > 0 || tinturas.length > 0) && (
              <div className="grid gap-3 border-t border-linea pt-6">
                <h3 className="rotulo">Está en</h3>
                <div className="flex flex-wrap gap-2">
                  {inProducts.map((p) => (
                    <Link key={p.slug} to={`/producto/${p.slug}`} className="chip">{p.name}</Link>
                  ))}
                  {tinturas.length === 1 && <Link to={`/producto/${tinturas[0].slug}`} className="chip">{tinturas[0].name}</Link>}
                  {tinturas.length > 1 && <Link to="/tienda?formato=tintura" className="chip">Tinturas madre ({tinturas.length})</Link>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
