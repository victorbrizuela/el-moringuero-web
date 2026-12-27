import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { article, leafNutrients } from '@/data/learn'
import { asset, srcSet } from '@/lib/asset'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { usePageTitle } from '@/lib/usePageTitle'

export function MoringaPage() {
  usePageTitle('La moringa', 'De dónde viene la moringa, qué aporta la hoja seca, a qué sabe y cómo se toma. Con fuentes.')
  return <ArticleSection />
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
      <p className="rotulo mt-4">Seguí leyendo</p>
      <ul className="grid gap-1.5 text-[.95rem]">
        <li><Link to="/ingredientes" className="enlace">Ingredientes</Link></li>
        <li><Link to="/recetas" className="enlace">Recetas</Link></li>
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
          <p className="rotulo !text-papel/80">La moringa</p>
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
              {i === 2 && <LeafNutrients />}
            </Fragment>
          ))}
        </div>
      </div>
    </article>
  )
}

/** Lo que aporta la hoja seca cada 100 g: la hoja en el centro y los nutrientes alrededor. */
function LeafNutrients() {
  const n = leafNutrients.items.length
  return (
    <Reveal as="figure" className="grid gap-6 rounded-[var(--radius-tile)] bg-arena p-6 md:p-10">
      <figcaption className="grid gap-1">
        <p className="rotulo">Gramo por gramo</p>
        <p className="titulo-sm">Lo que aporta la hoja seca, cada 100 g</p>
      </figcaption>
      {/* En compu, los nutrientes rodean la foto de la hoja. En el celular, van en dos columnas. */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[34rem] md:block">
        <div className="absolute inset-[27%] overflow-hidden rounded-full border-4 border-papel shadow-[0_10px_30px_-12px_rgba(40,40,30,.45)]">
          <img src={asset('img/editorial/hojas-sol.webp')} srcSet={srcSet('img/editorial/hojas-sol.webp')} sizes="18rem" alt="Hojas de moringa" loading="lazy" className="size-full object-cover" />
        </div>
        {leafNutrients.items.map((it, i) => {
          const ang = (i / n) * 2 * Math.PI - Math.PI / 2
          return (
            <div key={it.name} className="absolute grid w-[9.5rem] -translate-x-1/2 -translate-y-1/2 justify-items-center gap-0.5 text-center" style={{ left: `${50 + 40 * Math.cos(ang)}%`, top: `${50 + 40 * Math.sin(ang)}%` }}>
              <span className="font-serif text-[1.7rem] leading-none text-verde-oscuro">{it.value}</span>
              <span className="text-[.8rem] font-bold tracking-[.12em] uppercase">{it.name}</span>
              <span className="text-[.8rem] leading-snug text-suave">{it.note}</span>
            </div>
          )
        })}
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-5 md:hidden">
        {leafNutrients.items.map((it) => (
          <li key={it.name} className="grid gap-0.5">
            <span className="font-serif text-[1.5rem] leading-none text-verde-oscuro">{it.value}</span>
            <span className="text-[.75rem] font-bold tracking-[.12em] uppercase">{it.name}</span>
            <span className="text-[.8rem] leading-snug text-suave">{it.note}</span>
          </li>
        ))}
      </ul>
      <p className="text-[0.82rem] text-suave">Valores medidos en hoja seca de moringa. Fuente: <a href={leafNutrients.source.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-tinta">{leafNutrients.source.label}</a></p>
    </Reveal>
  )
}
