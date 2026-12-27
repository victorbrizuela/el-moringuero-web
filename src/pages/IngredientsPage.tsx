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
  const propiedades = fichaIngredientes[(active.id === 'hibiscus' ? 'ibiscus' : active.id) as keyof typeof fichaIngredientes]?.points ?? []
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
          <div aria-live="polite" className="grid content-start gap-8 overflow-hidden rounded-[var(--radius-tile)] bg-arena">
            {/* Foto grande arriba, con el nombre encima; abajo qué es, para qué se usa y sus propiedades con fuente. */}
            <div className="relative isolate grid aspect-[16/9] items-end overflow-hidden">
              {foto ? (
                <img key={foto} src={asset(foto.replace(/\.webp$/, '-ancho.webp'))} srcSet={srcSet(foto.replace(/\.webp$/, '-ancho.webp'))} sizes="(min-width: 768px) 50rem, 92vw" alt="" className="absolute inset-0 -z-10 size-full object-cover [animation:aparecer_.5s_ease]" />
              ) : (
                <div className="absolute inset-0 -z-10" style={{ background: active.color }} />
              )}
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(14,22,12,.8)_0%,rgba(14,22,12,.25)_55%,transparent_80%)]" />
              <div className="grid gap-1 p-7 text-papel md:p-10">
                <h2 className="titulo-lg">{active.name}</h2>
                <p className="font-serif text-lg text-papel/85 italic">{active.scientificName}</p>
              </div>
            </div>
            <div className="grid gap-8 px-7 md:grid-cols-2 md:px-10">
              <div className="grid content-start gap-2">
                <h3 className="rotulo">Qué es</h3>
                <p className="leading-relaxed">{active.whatItIs}</p>
              </div>
              <div className="grid content-start gap-2">
                <h3 className="rotulo">Para qué se usa</h3>
                <p className="leading-relaxed">{active.use}</p>
                {active.source && <p className="text-[0.8rem] text-suave">Fuente: <a href={active.source.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-tinta">{active.source.label}</a></p>}
              </div>
            </div>
            {propiedades.length > 0 && (
              <div className="grid gap-4 px-7 md:px-10">
                <h3 className="rotulo">Propiedades</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {propiedades.map((pt) => (
                    <li key={pt.title} className="grid content-start gap-1.5 rounded-2xl bg-fondo p-5">
                      <p className="font-bold">{pt.title}</p>
                      <p className="text-[.95rem] leading-relaxed text-suave">{pt.text}</p>
                      <p className="text-[.78rem] text-suave">Fuente: <a href={pt.source.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-tinta">{pt.source.label}</a></p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="px-7 pb-8 md:px-10 md:pb-10">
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
      </div>
    </section>
    </>
  )
}
