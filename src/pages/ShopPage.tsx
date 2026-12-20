import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { needs, formats, lines } from '@/data/taxonomy'
import { catalog, lineOf, sortForShop } from '@/lib/catalog'
import { ProductGrid } from '@/components/product/ProductCard'
import { PageHeader } from '@/components/ui/PageHeader'
import { usePageTitle } from '@/lib/usePageTitle'
import { HowToBuy } from '@/components/product/HowToBuy'
import { FormatChooser } from '@/components/product/FormatChooser'
import type { FormatId, LineId, NeedId } from '@/types/catalog'

/**
 * Tienda con filtros por línea, por objetivo y por formato.
 * Los filtros viven en la dirección (?linea=...&para=...&formato=...) para poder compartirlos.
 */
export function ShopPage() {
  usePageTitle('Tienda', 'Moringa en comprimidos, cápsulas, polvo y hoja triturada, y fórmulas con cúrcuma, magnesio, hibisco y hongos.')
  const [params, setParams] = useSearchParams()
  const need = params.get('para') as NeedId | null
  const format = params.get('formato') as FormatId | null
  const line = params.get('linea') as LineId | null

  const list = useMemo(
    () => sortForShop(catalog.filter((p) => (!line || lineOf(p) === line) && (!need || p.needs.includes(need)) && (!format || p.format === format))),
    [line, need, format],
  )
  const usedFormats = formats.filter((f) => catalog.some((p) => p.format === f.id))

  function toggle(key: 'linea' | 'para' | 'formato', value: string) {
    const next = new URLSearchParams(params)
    if (next.get(key) === value) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const activeNeed = needs.find((n) => n.id === need)
  const activeLine = lines.find((l) => l.id === line)
  const heading = activeNeed ?? activeLine

  return (
    <>
      <PageHeader
        kicker="Tienda"
        title={heading ? heading.name : 'Todos los productos'}
        image={activeNeed ? undefined : activeLine ? { src: activeLine.image, alt: activeLine.name } : { src: 'img/editorial/hojas-sol.webp', alt: 'Hojas de moringa al sol' }}
      >
        {heading ? heading.description : 'Suplementos con la moringa de nuestro campo, y otras fórmulas con plantas y hongos.'}
        {activeLine?.id === 'hongos' && !activeNeed && (
          <span className="mt-4 block"><Link to="/aprende?ingrediente=reishi#ingredientes" className="enlace enlace-flecha">Qué son el reishi y la melena de león</Link></span>
        )}
      </PageHeader>

      <div className="sticky top-[4.5rem] z-30 border-y md:top-24 border-linea bg-fondo/95 backdrop-blur">
        <div className="contenedor flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          <button className="chip" aria-pressed={!line && !need && !format} onClick={() => setParams({}, { replace: true })}>Todos</button>
          {lines.map((l) => (
            <button key={l.id} className="chip" aria-pressed={line === l.id} onClick={() => toggle('linea', l.id)}>{l.name}</button>
          ))}
          <span className="mx-1 w-px shrink-0 self-stretch bg-linea" aria-hidden="true" />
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
        <h2 className="mb-8 text-sm font-normal text-suave">{list.length} {list.length === 1 ? "producto" : "productos"}</h2>
        {list.length ? (
          <ProductGrid products={list} />
        ) : (
          <div className="grid justify-items-center gap-4 py-20 text-center">
            <p className="titulo-md">No hay productos con esa combinación</p>
            <button className="btn btn-contorno" onClick={() => setParams({}, { replace: true })}>Ver todos</button>
          </div>
        )}
      </section>
      {(!line || line === 'moringa') && !need && !format && <FormatChooser />}
      <HowToBuy />
    </>
  )
}
