import { Link } from 'react-router-dom'
import { ProductImage } from '@/components/ui/ProductImage'
import { formatName } from '@/lib/catalog'
import type { Product } from '@/types/catalog'
import { PriceTag } from './PriceTag'
import { AddToCartButton } from './AddToCartButton'

const badge = { 'out-of-stock': 'Sin stock', 'coming-soon': 'Próximamente' } as const

export function ProductCard({ product }: { product: Product }) {
  const href = `/producto/${product.slug}`
  return (
    <article className="group grid content-start gap-4">
      <Link to={href} className="relative block" aria-label={product.name}>
        <ProductImage src={product.images[0]} hoverSrc={product.images[1]} alt={product.name} className="[&_img]:group-hover:scale-[1.04]" />
        {product.availability !== 'available' && (
          <span className="absolute top-3 left-3 rounded-full bg-papel/90 px-3 py-1 text-xs font-medium text-suave">{badge[product.availability]}</span>
        )}
      </Link>
      <div className="grid gap-1.5">
        <p className="rotulo !text-[0.66rem]">{formatName(product.format)}</p>
        <h3 className="line-clamp-2 min-h-[2.5em] font-serif text-[1.3rem] leading-[1.25] md:text-[1.45rem]">
          <Link to={href} className="transition-colors hover:text-terracota">{product.name}</Link>
        </h3>
        <p className="line-clamp-2 min-h-[2.8em] text-sm leading-[1.4] text-suave">{product.presentation}</p>
      </div>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
        <PriceTag product={product} />
        <AddToCartButton product={product} size="sm" />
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
