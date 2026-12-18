import { Link, useParams } from 'react-router-dom'
import { getProduct, relatedProducts, formatName, needName, doseText, supplyDaysText } from '@/lib/catalog'
import { Gallery } from '@/components/product/Gallery'
import { PriceTag } from '@/components/product/PriceTag'
import { AddToCartButton } from '@/components/product/AddToCartButton'
import { CompositionTable } from '@/components/product/CompositionTable'
import { ProductGrid } from '@/components/product/ProductCard'
import { Accordion } from '@/components/ui/Accordion'
import { Icon } from '@/components/ui/Icon'
import { Pending, ValueOrPending } from '@/components/ui/Pending'
import { site } from '@/config/site'
import { listaHumana } from '@/lib/format'
import { productBadges } from '@/lib/badges'
import { usePageTitle } from '@/lib/usePageTitle'
import { NotFoundPage } from './NotFoundPage'
import { StickyBuyBar } from '@/components/product/StickyBuyBar'

export function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  usePageTitle(product?.name, product ? `${product.summary} ${product.presentation}.` : undefined)
  if (!product) return <NotFoundPage />

  const related = relatedProducts(product)
  const badges = productBadges(product)
  const facts = [
    { value: supplyDaysText(product) ? `${supplyDaysText(product)} días` : null, label: 'rinde' },
    { value: doseText(product) ? `${doseText(product)} por día` : null, label: 'dosis' },
    { value: formatName(product.format), label: 'formato' },
  ]

  return (
    <>
      <div className="contenedor pt-20 md:pt-28">
        <nav aria-label="Ruta" className="hidden flex-wrap items-center gap-2 py-4 text-sm text-suave md:flex">
          <Link to="/tienda" className="hover:text-tinta">Tienda</Link>
          <span aria-hidden="true">/</span>
          {product.needs[0] && (
            <>
              <Link to={`/tienda?para=${product.needs[0]}`} className="hover:text-tinta">{needName(product.needs[0])}</Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-tinta">{product.name}</span>
        </nav>
      </div>

      <section className="contenedor grid gap-8 pb-20 md:grid-cols-[1.05fr_1fr] md:gap-16 md:pb-28">
        <div className="md:sticky md:top-28 md:self-start">
          <Gallery images={product.images} alt={product.name} />
          {badges.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Características">
              {badges.map((b) => (
                <li key={b} className="flex items-center gap-1.5 rounded-full border border-linea bg-papel px-3 py-1.5 text-xs font-medium text-suave"><Icon name="leaf" className="size-3.5 text-oliva" />{b}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid content-start gap-8">
          <div className="grid gap-3 md:gap-4">
            <p className="rotulo">{formatName(product.format)}</p>
            <h1 className="titulo-lg">{product.name}</h1>
            <p className="text-lg text-suave">{product.summary}</p>
            <p className="text-sm text-suave">{product.presentation}</p>
          </div>

          <PriceTag product={product} size="lg" />

          <dl className="grid grid-cols-3 rounded-[var(--radius-tile)] bg-arena px-2 py-4">
            {facts.map((f, i) => (
              <div key={f.label} className={`grid min-w-0 gap-1 px-3 md:px-4 ${i ? 'border-l border-linea' : ''}`}>
                <dt className="order-2 text-xs text-suave">{f.label}</dt>
                <dd className="cifra font-serif text-lg leading-tight break-words md:text-2xl"><ValueOrPending value={f.value} /></dd>
              </div>
            ))}
          </dl>
          {product.supplyText && <p className="-mt-5 text-sm text-suave">{product.supplyText}</p>}

          <div id="comprar" className="flex flex-col gap-3 sm:flex-row">
            <AddToCartButton product={product} className="sm:flex-1" />
            {site.mercadoLibreUrl ? (
              <a href={site.mercadoLibreUrl} target="_blank" rel="noopener" className="btn btn-contorno sm:flex-1">Ver en Mercado Libre</a>
            ) : null}
          </div>

          <ul className="grid gap-3 text-sm text-suave sm:grid-cols-2">
            <li className="flex items-center gap-3"><Icon name="truck" className="size-5 shrink-0 text-oliva" />Envío a todo el país por Mercado Libre</li>
            <li className="flex items-center gap-3"><Icon name="pin" className="size-5 shrink-0 text-oliva" />Envío o retiro en Posadas</li>
            <li className="flex items-center gap-3"><Icon name="chat" className="size-5 shrink-0 text-oliva" />Cerrás el pedido por WhatsApp</li>
            <li className="flex items-center gap-3"><Icon name="seal" className="size-5 shrink-0 text-oliva" />Pagás con {listaHumana(site.paymentMethods)}</li>
          </ul>

          {product.forWhom.length > 0 && (
            <div className="grid gap-4 border-t border-linea pt-8">
              <h2 className="font-serif text-2xl">Es para vos si</h2>
              <ul className="grid gap-3">
                {product.forWhom.map((line) => (
                  <li key={line} className="flex gap-3"><Icon name="leaf" className="mt-0.5 size-5 shrink-0 text-oliva" />{line}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid gap-4 border-t border-linea pt-8">
            <h2 className="font-serif text-2xl">Qué contiene</h2>
            <CompositionTable product={product} />
          </div>

          <div className="grid gap-3 border-t border-linea pt-8">
            <h2 className="font-serif text-2xl">Cómo se toma</h2>
            <p className="text-suave"><ValueOrPending value={product.howToTake} /></p>
          </div>

          <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-suave">
            <span>RNPA {product.rnpa || <Pending />}</span>
            <span>RNE {site.rne}</span>
            <span>Industria Argentina</span>
          </p>

          {product.faq.length > 0 && (
            <div className="grid gap-4 pt-4">
              <h2 className="font-serif text-2xl">Preguntas</h2>
              <Accordion items={product.faq} />
            </div>
          )}
        </div>
      </section>

      <StickyBuyBar product={product} watchId="comprar" />

      {related.length > 0 && (
        <section className="border-t border-linea bg-papel py-20">
          <div className="contenedor">
            <h2 className="titulo-md mb-10">También te puede interesar</h2>
            <ProductGrid products={related} columns={3} />
          </div>
        </section>
      )}
    </>
  )
}
