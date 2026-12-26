import { Fragment, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { article, generalFaq, ingredients, recipes } from '@/data/learn'
import { ingredients as fichaIngredientes } from '@/data/ingredients'
import { getProduct } from '@/lib/catalog'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Accordion } from '@/components/ui/Accordion'
import { Icon } from '@/components/ui/Icon'
import { Pending } from '@/components/ui/Pending'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { usePageTitle } from '@/lib/usePageTitle'

const ingredientPhotos: Record<string, string | undefined> = Object.fromEntries(Object.values(fichaIngredientes).map((i) => [i.id, i.image]))

export function LearnPage() {
  usePageTitle('Qué es la moringa', 'De dónde viene la moringa, a qué sabe, qué aporta y cómo sumarla al mate, al batido o a la ensalada. Con fuentes.')
  return (
    <>
      <ArticleSection />
      <IngredientGuide />
      <RecipesSection />
      <section id="preguntas" className="seccion lisa scroll-mt-24">
        <div className="contenedor grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div className="self-start"><SectionHeading kicker="Preguntas" title="Lo que más nos preguntan" /></div>
          <Accordion items={generalFaq} />
        </div>
      </section>
    </>
  )
}

/** Índice de la nota y de la página. En compu queda fijo a la izquierda y marca la parte que se está leyendo; en el celular es un desplegable. */
function ArticleIndex() {
  const [activa, setActiva] = useState('nota-1')
  useEffect(() => {
    const ids = article.blocks.map((_, i) => `nota-${i + 1}`)
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActiva(visible.target.id)
      },
      { rootMargin: '-20% 0px -60% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  const enlaces = (
    <>
      <p className="rotulo">En esta nota</p>
      <ol className="grid gap-1 border-l border-linea">
        {article.blocks.map((b, i) => {
          const id = `nota-${i + 1}`
          return (
            <li key={id}>
              <a href={`#${id}`} aria-current={activa === id ? 'true' : undefined} className={`-ml-px block border-l-2 py-1.5 pl-4 text-[.95rem] transition-colors ${activa === id ? 'border-verde font-bold text-tinta' : 'border-transparent text-suave hover:text-tinta'}`}>{b.title}</a>
            </li>
          )
        })}
      </ol>
      <p className="rotulo mt-4">En esta página</p>
      <ul className="grid gap-1.5 text-[.95rem]">
        <li><a href="#ingredientes" className="enlace">Guía de ingredientes</a></li>
        <li><a href="#recetas" className="enlace">Recetas</a></li>
        <li><a href="#preguntas" className="enlace">Preguntas frecuentes</a></li>
      </ul>
    </>
  )
  return (
    <nav aria-label="Índice">
      <details className="group rounded-[var(--radius-tile)] border border-linea bg-arena/60 px-5 py-4 md:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between font-bold [&::-webkit-details-marker]:hidden">Índice<Icon name="down" className="size-5 transition-transform group-open:rotate-180" /></summary>
        <div className="mt-4 grid gap-3">{enlaces}</div>
      </details>
      <div className="sticky top-32 hidden gap-3 md:grid">{enlaces}</div>
    </nav>
  )
}

function ArticleSection() {
  return (
    <article>
      <header className="primera-pantalla relative isolate flex items-end overflow-hidden text-papel">
        <img src={asset(article.image)} alt={article.imageAlt} className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(32,24,16,.4)_0%,rgba(32,24,16,.1)_40%,rgba(32,24,16,.8)_100%)]" />
        <div className="contenedor grid gap-5 pt-12 pb-14">
          <p className="rotulo !text-papel/80">Aprendé · {article.readingTime}</p>
          <h1 className="titulo-xl max-w-[14ch]">{article.title}</h1>
          <p className="max-w-[48ch] text-lg font-light text-papel/90">{article.lead}</p>
        </div>
      </header>
      <div className="seccion contenedor grid gap-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-16 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <ArticleIndex />
        <div className="grid max-w-[44rem] gap-14 md:gap-16">
          {article.blocks.map((b, i) => (
            <Fragment key={b.title}>
              {i === 2 && (
                <Reveal as="figure" className="grid gap-3">
                  <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-tile)] bg-arena">
                    <img src={asset('img/editorial/camino-colorado.webp')} srcSet={srcSet('img/editorial/camino-colorado.webp', true)} sizes="(min-width: 1024px) 44rem, 92vw" alt="Camino de tierra colorada entre árboles" loading="lazy" className="paralaje size-full object-cover" />
                  </div>
                  <figcaption className="text-[.9rem] text-suave">Tierra colorada y monte, como en el entorno de nuestro campo.</figcaption>
                </Reveal>
              )}
              <Reveal as="section" id={`nota-${i + 1}`} className="grid scroll-mt-28 content-start gap-4">
                <p className="rotulo">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="titulo-md">{b.title}</h2>
                <p className={`text-[1.1rem] leading-[1.75] text-tinta/85 ${i === 0 ? 'primera-letra' : ''}`}>{b.text}</p>
                {b.source && <p className="text-[0.82rem] text-suave">Fuente: <a href={b.source.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-tinta">{b.source.label}</a></p>}
              </Reveal>
            </Fragment>
          ))}
        </div>
      </div>
    </article>
  )
}

function IngredientGuide() {
  // ?ingrediente=reishi abre la guía en ese ingrediente (se usa desde la tienda).
  const [params] = useSearchParams()
  const pedido = params.get('ingrediente')
  const [activeId, setActiveId] = useState(ingredients.some((i) => i.id === pedido) ? pedido! : ingredients[0].id)
  const active = ingredients.find((i) => i.id === activeId) ?? ingredients[0]
  const inProducts = active.products.map(getProduct).filter(Boolean)
  // La foto sale de la ficha de ingredientes (el hibisco ahí se llama 'ibiscus').
  const foto = ingredientPhotos[active.id === 'hibiscus' ? 'ibiscus' : active.id]
  return (
    <section id="ingredientes" className="seccion scroll-mt-24 bg-papel">
      <div className="contenedor">
        <SectionHeading kicker="Guía de ingredientes" title="Qué hay en cada frasco">
          Elegí un ingrediente para ver qué es y para qué se usa.
        </SectionHeading>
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
                <h3 className="titulo-md">{active.name}</h3>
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
                <h4 className="rotulo">Qué es</h4>
                <p>{active.whatItIs}</p>
              </div>
              <div className="grid content-start gap-2">
                <h4 className="rotulo">Para qué se usa</h4>
                <p>{active.use}</p>
                {active.source && <p className="text-[0.8rem] text-suave">Fuente: <a href={active.source.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-tinta">{active.source.label}</a></p>}
              </div>
            </div>
            {inProducts.length > 0 && (
              <div className="grid gap-3 border-t border-linea pt-6">
                <h4 className="rotulo">Está en</h4>
                <div className="flex flex-wrap gap-2">
                  {inProducts.map((p) => (
                    <Link key={p!.slug} to={`/producto/${p!.slug}`} className="chip">{p!.name}</Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function RecipesSection() {
  return (
    <section id="recetas" className="seccion lisa scroll-mt-24">
      <div className="contenedor">
        <SectionHeading kicker="Recetas" title="Para el mate, el batido y la mesa">
          Si es tu primera vez con moringa, empezá con poca cantidad.
        </SectionHeading>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-6">
          {recipes.map((r, i) => {
            const product = getProduct(r.product)
            // Filas de tres; si sobran una o dos, las últimas van de a dos y más anchas, para que no queden huecos.
            const n = recipes.length
            const ancha = (n % 3 === 2 && i >= n - 2) || (n % 3 === 1 && i >= n - 4)
            const solaMd = n % 2 === 1 && i === n - 1
            return (
              <Reveal as="article" key={r.slug} delay={(i % 3) * 80} className={`grid content-start gap-5 scroll-mt-28 ${ancha ? 'lg:col-span-3' : 'lg:col-span-2'} ${solaMd ? 'md:max-lg:col-span-2' : ''}`}>
                <div id={`receta-${r.slug}`} className={`relative aspect-[4/5] overflow-hidden rounded-[var(--radius-tile)] bg-arena ${ancha ? 'lg:aspect-[3/2]' : ''} ${solaMd ? 'md:max-lg:aspect-[16/9]' : ''}`}>
                  {r.image ? (
                    <img src={asset(r.image)} srcSet={srcSet(r.image)} sizes={sizes.third} alt={r.name} loading="lazy" className={`absolute inset-0 size-full object-cover ${ancha && !r.imageFocus ? 'lg:object-[50%_78%]' : ''}`} style={ancha && r.imageFocus ? { objectPosition: r.imageFocus } : undefined} />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center bg-verde p-8 text-center font-serif text-4xl text-papel/90 italic">{r.name}</div>
                  )}
                </div>
                <div className="grid gap-1">
                  <p className="rotulo !text-[0.66rem]">{r.with} · {r.time} · {r.yields}</p>
                  <h3 className="titulo-md">{r.name}</h3>
                </div>
                <ul className="grid gap-1.5 text-[0.95rem]">
                  {r.ingredients.map((x) => <li key={x} className="flex gap-2"><span className="text-oliva">·</span>{x}</li>)}
                </ul>
                {r.pendingAmount && <p><Pending label={r.pendingAmount} /></p>}
                <ol className="grid gap-2 text-[0.95rem] text-suave">
                  {r.steps.map((s, n) => <li key={s} className="flex gap-3"><span className="font-serif text-tinta">{n + 1}.</span>{s}</li>)}
                </ol>
                {product && <Link to={`/producto/${product.slug}`} className="enlace enlace-flecha w-fit text-sm">{product.name}</Link>}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
