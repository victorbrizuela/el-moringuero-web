import { useState } from 'react'
import { Link } from 'react-router-dom'
import { recipes } from '@/data/learn'
import { getProduct } from '@/lib/catalog'
import { asset, sizes, srcSet } from '@/lib/asset'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pending } from '@/components/ui/Pending'
import { Reveal } from '@/components/ui/Reveal'
import { usePageTitle } from '@/lib/usePageTitle'
import type { Recipe } from '@/types/content'

const filtros: { id: 'todas' | Recipe['kind']; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'bebida', label: 'Bebidas' },
  { id: 'comida', label: 'Comidas' },
]

export function RecipesPage() {
  usePageTitle('Recetas', 'Recetas con moringa en polvo y triturada: mate, batidos, limonada, chipa, hummus y aderezos.')
  const [filtro, setFiltro] = useState<(typeof filtros)[number]['id']>('todas')
  const lista = recipes.filter((r) => filtro === 'todas' || r.kind === filtro)
  return (
    <>
      <PageHeader kicker="Recetas" title="Recetas con moringa" image={{ src: 'img/editorial/mate.webp', alt: 'Mate con moringa sobre la mesa' }}>
        Ideas simples para sumar la moringa a lo que ya tomás y cocinás.
      </PageHeader>
      <section className="seccion pt-0">
        <div className="contenedor grid gap-10">
          <div role="group" aria-label="Tipo de receta" className="flex flex-wrap gap-2">
            {filtros.map((f) => (
              <button key={f.id} aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)} className={`chip ${filtro === f.id ? '!bg-verde !text-papel' : ''}`}>{f.label}</button>
            ))}
          </div>
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {lista.map((r, i) => <RecipeCard key={r.slug} r={r} delay={(i % 2) * 80} />)}
          </div>
        </div>
      </section>
    </>
  )
}

function RecipeCard({ r, delay }: { r: Recipe; delay: number }) {
  const product = getProduct(r.product)
  return (
    <Reveal as="article" delay={delay} className="flex h-full flex-col gap-5">
      <div id={`receta-${r.slug}`} className="relative aspect-[3/2] scroll-mt-28 overflow-hidden rounded-[var(--radius-tile)] bg-arena">
        {r.image ? (
          <img src={asset(r.image)} srcSet={srcSet(r.image)} sizes={sizes.half} alt={r.name} loading="lazy" className="absolute inset-0 size-full object-cover" style={{ objectPosition: r.imageFocus ?? '50% 70%' }} />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-verde p-8 text-center font-serif text-4xl text-papel/90 italic">{r.name}</div>
        )}
      </div>
      <div className="grid gap-2">
        <p className="rotulo !text-[0.66rem]">{r.with} · {r.time} · {r.yields}</p>
        <h2 className="titulo-md">{r.name}</h2>
        <p className="text-[1.05rem] text-tinta/85">{r.intro}</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="grid content-start gap-2">
          <h3 className="rotulo">Ingredientes</h3>
          <ul className="grid gap-1.5 text-[0.95rem]">
            {r.ingredients.map((x) => <li key={x} className="flex gap-2"><span className="text-oliva">·</span>{x}</li>)}
          </ul>
          {r.pendingAmount && <p><Pending label={r.pendingAmount} /></p>}
        </div>
        <div className="grid content-start gap-2">
          <h3 className="rotulo">Preparación</h3>
          <ol className="grid gap-2 text-[0.95rem] text-suave">
            {r.steps.map((s, n) => <li key={s} className="flex gap-3"><span className="font-serif text-tinta">{n + 1}.</span>{s}</li>)}
          </ol>
        </div>
      </div>
      {/* El consejo y el producto van al pie: así las dos tarjetas de cada fila terminan a la misma altura. */}
      <div className="mt-auto grid gap-5">
        {r.tip && <p className="rounded-[var(--radius-tile)] bg-lima-suave px-5 py-3 text-[0.95rem]"><strong>Consejo.</strong> {r.tip}</p>}
        {product && <Link to={`/producto/${product.slug}`} className="enlace enlace-flecha w-fit text-sm">{product.name}</Link>}
      </div>
    </Reveal>
  )
}
