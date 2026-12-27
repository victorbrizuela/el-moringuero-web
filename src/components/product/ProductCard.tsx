import { Link } from 'react-router-dom'
import { ProductImage } from '@/components/ui/ProductImage'
import { formatPrice } from '@/lib/format'
import { displayImages, needName, lineOf, lineName } from '@/lib/catalog'
import type { Product } from '@/types/catalog'
import { AddToCartButton } from './AddToCartButton'

const badge = { 'out-of-stock': 'Sin stock', 'coming-soon': 'Próximamente' } as const

/** Tarjeta de producto: foto cuadrada sobre arena, para qué sirve en un rótulo, nombre en negrita, una línea de qué es y el botón de agregar. */
export function ProductCard({ product }: { product: Product }) {
  const href = `/producto/${product.slug}`
  const { images, fill } = displayImages(product)
  const etiqueta = product.availability !== 'available' ? badge[product.availability] : product.featured ? 'Más elegido' : undefined
  return (
    <article className="group flex h-full flex-col">
      <Link to={href} className="relative block" aria-label={etiqueta ? `${product.name}, ${etiqueta}` : product.name}>
        <ProductImage src={images[0]} hoverSrc={images[1]} fill={fill} alt="" className="[&_img]:group-hover:scale-[1.04]" />
        {product.availability !== 'available' ? (
          <span className="pastilla pastilla-lima absolute top-2 left-2 max-md:min-h-[1.35rem] max-md:px-2 max-md:text-[.66rem] md:top-3 md:left-3 !normal-case">{badge[product.availability]}</span>
        ) : product.featured ? (
          <span className="pastilla pastilla-lima absolute top-2 left-2 max-md:min-h-[1.35rem] max-md:px-2 max-md:text-[.66rem] md:top-3 md:left-3">Más elegido</span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col gap-2 pt-5">
        <p className="min-h-[1.1rem] text-[.7rem] leading-tight font-bold tracking-[.14em] text-verde uppercase md:text-[.74rem]">{product.needs[0] ? needName(product.needs[0]) : lineName(lineOf(product))}</p>
        <h3 className="text-[1.2rem] leading-snug font-bold md:text-[1.3rem]">
          <Link to={href} className="transition-colors hover:text-verde">{product.name}</Link>
        </h3>
        <p className="line-clamp-2 text-[0.95rem] leading-[1.45] text-suave">{product.summary}</p>
        {product.availability !== 'coming-soon' && (
          product.price !== null
            ? <p className="cifra pt-1 font-bold">{formatPrice(product.price)}</p>
            : <p className="pt-1 text-[.95rem] text-suave">Precio a confirmar</p>
        )}
        {product.availability === 'available' ? (
          <AddToCartButton product={product} className="mt-auto w-full" />
        ) : (
          <Link to={href} className="btn btn-primario mt-auto w-full" aria-label={`Avisame cuando esté ${product.name}`}>Avisame</Link>
        )}
      </div>
    </article>
  )
}

export function ProductGrid({ products, columns = 4 }: { products: Product[]; columns?: 3 | 4 }) {
  return (
    <div className={`grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 ${columns === 3 ? 'md:grid-cols-3' : 'lg:grid-cols-4'}`}>
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  )
}
