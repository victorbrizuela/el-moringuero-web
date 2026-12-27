import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { ProductImage } from '@/components/ui/ProductImage'
import { needs, formats, lines } from '@/data/taxonomy'
import { featuredProducts, productsByNeed, productsByLine, catalog, displayImages } from '@/lib/catalog'
import type { Product } from '@/types/catalog'
import { navigation } from './navigation'

type Tab = 'elegidos' | 'linea' | 'objetivo' | 'formato'

const tabs: { id: Tab; label: string }[] = [
  { id: 'elegidos', label: 'Más elegidos' },
  { id: 'linea', label: 'Por línea' },
  { id: 'objetivo', label: 'Por objetivo' },
  { id: 'formato', label: 'Por formato' },
]

const usedFormats = formats.filter((f) => catalog.some((p) => p.format === f.id))

/**
 * Menú principal desplegable. En computadora son tres columnas:
 * secciones en serif, enlaces de la sección elegida y productos destacados.
 * En celular es una lista con secciones que se abren.
 */
export function MainMenu({ onNavigate }: { onNavigate: () => void }) {
  const [tab, setTab] = useState<Tab>('elegidos')
  const [productsOpen, setProductsOpen] = useState(true)
  const picks = featuredProducts(3)

  const links =
    tab === 'linea' ? lines.map((l) => ({ to: `/tienda?linea=${l.id}`, label: l.name }))
    : tab === 'objetivo' ? needs.map((n) => ({ to: `/tienda?para=${n.id}`, label: n.name }))
    : tab === 'formato' ? usedFormats.map((f) => ({ to: `/tienda?formato=${f.id}`, label: f.name }))
    : [{ to: '/tienda', label: 'Toda la tienda' }, ...needs.slice(0, 3).map((n) => ({ to: `/tienda?para=${n.id}`, label: n.name }))]

  const shown: Product[] =
    tab === 'linea' ? lines.map((l) => productsByLine(l.id).find((p) => p.featured) ?? productsByLine(l.id)[0]).filter(Boolean).slice(0, 3)
    : tab === 'objetivo' ? needs.map((n) => productsByNeed(n.id).find((p) => p.featured) ?? productsByNeed(n.id)[0]).filter(Boolean).slice(0, 3)
    : picks

  return (
    <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] animate-[aparecer_.25s_ease] overflow-y-auto border-b border-linea bg-fondo shadow-[0_24px_40px_-24px_rgba(69,68,58,.35)]">
      <div className="contenedor grid gap-10 py-8 lg:grid-cols-[13rem_12rem_1fr] lg:gap-10 lg:py-10">
        {/* Columna 1: secciones */}
        <nav aria-label="Menú principal" className="lg:border-r lg:border-tinta/70 lg:pr-8">
          <ul className="grid gap-3">
            <li>
              <button onClick={() => setProductsOpen((v) => !v)} aria-expanded={productsOpen} className="flex w-full items-center justify-between font-serif text-[1.65rem]">
                {navigation[0].label} <Icon name={productsOpen ? 'up' : 'down'} className="size-4" />
              </button>
              {productsOpen && (
                <ul className="mt-2 grid gap-1">
                  {tabs.map((t) => (
                    <li key={t.id}>
                      <button onClick={() => setTab(t.id)} aria-pressed={tab === t.id} className={`w-full px-4 py-2 text-left font-serif text-[1.1rem] transition-colors ${tab === t.id ? 'bg-lima-suave' : 'hover:bg-arena'}`}>
                        {t.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            {navigation.slice(1).map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={onNavigate} className="block font-serif text-[1.65rem] transition-colors hover:text-verde">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Columna 2: enlaces de la pestaña elegida */}
        <div className="grid content-start gap-3 lg:pt-24">
          <ul className="grid gap-3">
            {links.map((l, i) => (
              <li key={l.to}>
                <Link to={l.to} onClick={onNavigate} className={`transition-colors hover:text-verde ${i === 0 ? 'font-bold text-verde-oscuro' : 'text-[0.95rem] text-suave'}`}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link to="/contacto#como-pagar" onClick={onNavigate} className="mt-4 grid w-fit grid-cols-[auto_auto] overflow-hidden rounded-lg border border-tinta text-[0.9rem] leading-tight">
            <span className="px-4 py-2.5 font-bold">Pagando por<br />transferencia</span>
            <span className="grid place-items-center bg-lima-suave px-3 font-serif text-[1.05rem]">5 %<br />off</span>
          </Link>
        </div>

        {/* Columna 3: productos */}
        <div className="hidden gap-6 lg:grid lg:grid-cols-3">
          {shown.map((p) => (
            <article key={p.slug} className="grid content-start gap-3">
              <Link to={`/producto/${p.slug}`} onClick={onNavigate} tabIndex={-1} aria-hidden="true"><ProductImage src={displayImages(p).images[0]} fill={displayImages(p).fill} alt="" /></Link>
              <h3 className="text-[1.15rem] font-bold leading-snug text-verde-oscuro">{p.name}</h3>
              <p className="line-clamp-2 text-[0.9rem] text-suave">{p.summary}</p>
              <Link to={`/producto/${p.slug}`} onClick={onNavigate} className="btn btn-oscuro mt-1 w-full">Ver producto</Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
