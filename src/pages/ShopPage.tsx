import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { needs, formats } from '@/data/taxonomy'
import { catalog, sortForShop } from '@/lib/catalog'
import { ProductGrid } from '@/components/product/ProductCard'
import { PageHeader } from '@/components/ui/PageHeader'
import { usePageTitle } from '@/lib/usePageTitle'
import { HowToBuy } from '@/components/product/HowToBuy'
import type { FormatId, NeedId } from '@/types/catalog'

/** Tienda con filtros por objetivo y por formato. Los filtros viven en la dirección (?para=...&formato=...) para poder compartirlos. */
export function ShopPage() {
  usePageTitle('Tienda')
  const [params, setParams] = useSearchParams()
  const need = params.get('para') as NeedId | null
  const format = params.get('formato') as FormatId | null

  const list = useMemo(
    () => sortForShop(catalog.filter((p) => (!need || p.needs.includes(need)) && (!format || p.format === format))),
    [need, format],
  )
  const usedFormats = formats.filter((f) => catalog.some((p) => p.format === f.id))

  function toggle(key: 'para' | 'formato', value: string) {
    const next = new URLSearchParams(params)
    if (next.get(key) === value) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const activeNeed = needs.find((n) => n.id === need)

  return (
    <>
      <PageHeader kicker="Tienda" title={activeNeed ? activeNeed.name : <>Toda la <em>moringa</em></>}>
        {activeNeed ? activeNeed.description : 'Comprimidos, cápsulas, polvo y hoja triturada. Hechos con la moringa de nuestro campo.'}
      </PageHeader>

      <div className="sticky top-16 z-30 border-y border-linea bg-fondo/95 backdrop-blur md:top-20">
        <div className="contenedor flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          <button className="chip" aria-pressed={!need && !format} onClick={() => setParams({}, { replace: true })}>Todos</button>
          {needs.map((n) => (
            <button key={n.id} className="chip" aria-pressed={need === n.id} onClick={() => toggle('para', n.id)}>{n.name}</button>
          ))}
          <span className="mx-1 w-px shrink-0 self-stretch bg-linea" aria-hidden="true" />
          {usedFormats.map((f) => (
            <button key={f.id} className="chip" aria-pressed={format === f.id} onClick={() => toggle('formato', f.id)}>{f.name}</button>
          ))}
        </div>
      </div>

      <section className="contenedor py-12 md:py-16">
        <p className="mb-8 text-sm text-suave">{list.length} {list.length === 1 ? 'producto' : 'productos'}</p>
        {list.length ? (
          <ProductGrid products={list} />
        ) : (
          <div className="grid justify-items-center gap-4 py-20 text-center">
            <p className="font-serif text-3xl">No hay productos con esa combinación</p>
            <button className="btn btn-contorno" onClick={() => setParams({}, { replace: true })}>Ver todos</button>
          </div>
        )}
        <div className="mt-20 md:mt-28">
          <HowToBuy />
        </div>
      </section>
    </>
  )
}
