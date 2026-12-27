import { Link, useParams } from 'react-router-dom'
import { lineOf, lineName, getProduct, relatedProducts, featuredProducts, isPurchasable, needName, formatName, doseText, displayImages, productFaq } from '@/lib/catalog'
import { Gallery } from '@/components/product/Gallery'
import { AddToCartButton } from '@/components/product/AddToCartButton'
import { CompositionTable } from '@/components/product/CompositionTable'
import { PaymentChoice } from '@/components/product/PaymentChoice'
import { ProductCarousel } from '@/components/product/ProductCarousel'
import { ProductImage } from '@/components/ui/ProductImage'
import { Accordion } from '@/components/ui/Accordion'
import { Icon } from '@/components/ui/Icon'
import { ValueOrPending } from '@/components/ui/Pending'
import { site, mercadoLibreLink } from '@/config/site'
import { asset, sizes, srcSet } from '@/lib/asset'
import { formatPrice } from '@/lib/format'
import { priceWith } from '@/lib/payment'
import { productBadges } from '@/lib/badges'
import { usePageTitle } from '@/lib/usePageTitle'
import { getIngredient } from '@/data/ingredients'
import { whatsappLink } from '@/lib/whatsapp'
import { useCart } from '@/state/cart'
import type { Product } from '@/types/catalog'
import { NotFoundPage } from './NotFoundPage'
import { StickyBuyBar } from '@/components/product/StickyBuyBar'
import { IngredientsSection } from '@/components/product/IngredientsSection'

const hasMoringa = (p: Product) => p.ingredients.includes('moringa')

/** Ingredientes sin foto: se muestran con su símbolo. */

export function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  const { payment } = useCart()
  const par = product ? getProduct(`${product.slug}-x2`) : undefined
  usePageTitle(product?.name ?? 'Página no encontrada', product ? [product.summary, product.presentation && `${product.presentation}.`].filter(Boolean).join(' ') : undefined)
  if (!product) return <NotFoundPage />

  // Si el producto todavía no está, se sugieren solo los que ya se pueden comprar.
  const related = product.availability === 'coming-soon'
    ? [...new Set([...relatedProducts(product).filter(isPurchasable), ...featuredProducts(4)])].slice(0, 4)
    : relatedProducts(product)
  const badges = productBadges(product)
  const moringa = hasMoringa(product)
  const ambient = product.ambientImage
  const dose = doseText(product)
  const days = product.daysSupply ? String(product.daysSupplyMax ?? product.daysSupply) : null
  const faq = productFaq(product)
  const countable = ['comprimido', 'cápsula', 'gota'].includes(product.unit)
  const summary = (
    <div className="grid gap-2 text-[1.05rem]">
      <p>{product.summary}</p>
      {((dose && countable) || days) && (
        <p>
          {dose && countable && <>{dose === '1' ? 'Se toma' : 'Se toman'} <strong>{dose} {dose === '1' ? product.unit : `${product.unit}s`}</strong> por día. </>}
          {days && <>Rinde {product.daysSupplyMax ? 'hasta ' : ''}<strong>{days} días</strong>.</>}
        </p>
      )}
      {product.supplyText && !days && <p className="text-suave">{product.supplyText}</p>}
      {product.ingredients.length > 1 && (
        <ul className="mt-2 flex flex-wrap gap-2" aria-label="Ingredientes">
          {product.ingredients.map((id) => {
            const ing = getIngredient(id)
            if (!ing) return null
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => document.getElementById('ingredientes')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="flex items-center gap-2 rounded-full border border-linea bg-papel py-1 pr-3.5 pl-1 text-[0.85rem] transition-colors hover:border-tinta/40"
                >
                  {ing.image ? (
                    <img src={asset(ing.image.replace(/\.webp$/, '-600.webp'))} alt="" className="size-7 rounded-full object-cover" loading="lazy" />
                  ) : (
                    <span className="grid size-7 place-items-center rounded-full bg-verde-oscuro font-serif text-[0.8rem] text-papel">{ing.symbol ?? ing.name.slice(0, 1)}</span>
                  )}
                  {ing.name}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
  const badge = product.availability === 'out-of-stock' ? 'Sin stock' : product.availability === 'coming-soon' ? 'Próximamente' : product.featured ? 'Más elegido' : undefined

  return (
    <>
      {/* Primera pantalla: todo lo necesario para comprar. Lo demás va debajo. */}
      <section className="contenedor grid grid-cols-[minmax(0,1fr)] gap-5 pt-4 pb-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-14 md:pt-8 md:pb-20 lg:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <Gallery {...displayImages(product)} alt={product.name} badge={badge} />
          {!product.images.length && <p className="mt-3 text-[.88rem] text-suave">Foto del ingrediente. La del producto la sumamos cuando esté en la tienda.</p>}
        </div>

        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-4 md:gap-5">
          <div className="grid gap-2 md:gap-3">
            <nav aria-label="Ruta" className="hidden flex-wrap items-center gap-1.5 text-[0.92rem] md:flex">
              <Link to="/" className="hover:underline">Inicio</Link>
              <span aria-hidden="true">/</span>
              <Link to="/tienda" className="hover:underline">Tienda</Link>
              <span aria-hidden="true">/</span>
              <Link to={`/tienda?linea=${lineOf(product)}`} className="hover:underline">{lineName(lineOf(product))}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{product.name}</span>
            </nav>
            <h1 className="titulo-lg">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {product.presentation && <span className="chip !min-h-8 max-w-full !whitespace-normal py-1 text-left max-md:!text-[0.85rem]">{product.presentation}</span>}
              {product.needs[0] && (
                <Link to={`/tienda?para=${product.needs[0]}`} className="pastilla pastilla-menta">{needName(product.needs[0])}</Link>
              )}
            </div>
          </div>

          <div className="hidden md:block">{summary}</div>

          {product.availability === 'available' && product.price !== null && <PaymentChoice price={product.price} />}
          {product.availability === 'available' && product.price === null && (
            <div className="grid gap-1 rounded-[var(--radius-tile)] bg-arena px-5 py-4">
              <p className="font-bold">Precio a confirmar</p>
              {par && isPurchasable(par) && (
                <p className="text-[.95rem] text-suave">Mientras tanto, lo tenés en <Link to={`/producto/${par.slug}`} className="enlace">{par.name}, a {formatPrice(par.price!)}</Link>.</p>
              )}
            </div>
          )}

          <div id="comprar" className="grid gap-3">
            {product.availability === 'available' ? (
              <AddToCartButton
                product={product}
                className="min-h-14 w-full whitespace-normal text-[0.95rem] max-lg:text-[0.86rem] max-lg:tracking-[.1em]"
                label={product.price !== null ? `Agregar al pedido · ${formatPrice(priceWith(product.price, payment))}` : 'Agregar al pedido'}
              />
            ) : (
              <>
                <p className="rounded-[var(--radius-tile)] bg-arena px-5 py-4 text-center text-[0.98rem]">
                  {product.availability === 'coming-soon' ? 'Lo estamos preparando para la tienda.' : 'Por ahora no tenemos stock.'} Escribinos y te avisamos cuando esté.
                </p>
                <a href={whatsappLink(`Hola, quería saber cuándo va a estar ${product.name}.`)} target="_blank" rel="noopener" className="btn btn-primario min-h-14 w-full gap-2 text-[0.95rem]">
                  <Icon name="chat" className="size-5" />Avisame por WhatsApp
                </a>
              </>
            )}
          </div>

          <div className="md:hidden">{summary}</div>

          {badges.length > 0 && (
            <ul className="mx-auto flex flex-wrap justify-center gap-x-8 gap-y-2" aria-label="Características">
              {badges.map((b) => (
                <li key={b} className="flex items-center gap-2 text-[0.82rem] font-bold tracking-[0.12em] uppercase"><Icon name="check" className="size-4" />{b}</li>
              ))}
            </ul>
          )}

          <hr className="border-dorado" />
          <p className="text-center font-bold">Envíos a todo el país · Retiro en Posadas</p>
          {product.availability === 'available' && <p className="-mt-3 text-center text-[0.95rem] text-suave">¿Preferís comprar por Mercado Libre? <a href={mercadoLibreLink} target="_blank" rel="noopener" className="enlace">Ver en Mercado Libre</a></p>}

          {(product.availability === 'available' || product.howToTake || product.composition.length > 0) && (
          <div>
            <details className="group border-y border-tinta/25">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[1rem] font-bold tracking-[0.12em] uppercase [&::-webkit-details-marker]:hidden">
                Modo de uso y composición
                <Icon name="down" className="size-5 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <div className="grid gap-6 pb-8">
                <div className="grid gap-1">
                  <h3 className="font-bold">Cómo se toma</h3>
                  <p className="text-suave"><ValueOrPending value={product.howToTake} /></p>
                </div>
                <div className="grid gap-2">
                  <h3 className="font-bold">Qué contiene</h3>
                  <CompositionTable product={product} />
                </div>
                <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-suave">
                  <span>RNE {site.rne}</span>
                  <span>{formatName(product.format)}</span>
                  <span>Industria Argentina</span>
                </p>
              </div>
            </details>
          </div>
          )}
        </div>
      </section>

      <StickyBuyBar product={product} watchId="comprar" />

      <IngredientsSection product={product} />

      {/* Para quién es y preguntas. La foto de ambiente aparece solo si el producto tiene una propia. */}
      {(product.forWhom.length > 0 || faq.length > 0) && (
        <section className={ambient ? 'grid md:grid-cols-2' : 'seccion'}>
          {ambient && (
            <div className="foto-ambiente min-h-[22rem] md:min-h-[36rem]">
              <img src={asset(ambient)} srcSet={srcSet(ambient)} sizes={sizes.half} alt="" loading="lazy" />
            </div>
          )}
          <div className={ambient ? 'grid content-center gap-6 px-[clamp(1.25rem,5vw,5rem)] py-14 md:py-20' : 'contenedor grid max-w-[52rem] gap-6'}>
            <h2 className="titulo-lg">Pensado para</h2>
            {product.forWhom.length > 0 && (
              <ul className="grid gap-3">
                {product.forWhom.map((line) => (
                  <li key={line} className="flex gap-3 text-[1.05rem]"><Icon name="check" className="mt-1 size-5 shrink-0 text-verde" />{line}</li>
                ))}
              </ul>
            )}
            {faq.length > 0 && <Accordion items={faq} firstOpen />}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="seccion">
          <div className="contenedor">
            <div className="mb-10 grid gap-3">
              <h2 className="titulo-lg">{product.availability === 'coming-soon' ? 'Mientras tanto' : 'También te puede interesar'}</h2>
              <p className="max-w-[48ch] text-suave">{product.availability === 'coming-soon' ? 'Productos que ya están disponibles en la tienda.' : `Productos que complementan ${product.name} o lo ofrecen en otro formato.`}</p>
            </div>
            <ProductCarousel
              products={related}
              label="Productos relacionados"
              renderItem={(p) => (
                <Link to={`/producto/${p.slug}`} className="group grid gap-3">
                  <ProductImage src={displayImages(p).images[0]} fill={displayImages(p).fill} alt="" className="[&_img]:group-hover:scale-[1.04]" />
                  {p.needs[0] && <span className="pastilla pastilla-menta w-fit">{needName(p.needs[0])}</span>}
                  <h3 className="text-[1.15rem] leading-snug font-bold group-hover:underline">{p.name}</h3>
                </Link>
              )}
            />
          </div>
        </section>
      )}

      {moringa && (
        <>
          <section className="grid bg-verde-oscuro text-papel md:grid-cols-2">
            <div className="grid content-center gap-5 px-[clamp(1.25rem,5vw,5rem)] py-14 md:py-20">
              <p className="rotulo !text-lima">Origen</p>
              <h2 className="titulo-lg">Del campo al frasco, en nuestras manos</h2>
              <p className="bajada max-w-[48ch] text-papel/85">La hoja de este producto creció en {site.origin}. La cosechamos, la secamos a la sombra y la envasamos nosotros.</p>
              <Link to="/nosotros" className="enlace enlace-flecha w-fit text-lima hover:!text-papel">Recorré el campo</Link>
            </div>
            <div className="foto-ambiente min-h-[20rem]">
              <img src={asset('img/editorial/hojas-oscuras.webp')} srcSet={srcSet('img/editorial/hojas-oscuras.webp')} sizes={sizes.half} alt="Hojas de moringa a contraluz" loading="lazy" />
            </div>
          </section>
        </>
      )}
    </>
  )
}
