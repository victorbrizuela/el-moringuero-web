import { formatPrice } from '@/lib/format'
import { pricePerDay } from '@/lib/catalog'
import type { Product } from '@/types/catalog'

export function PriceTag({ product, size = 'md' }: { product: Product; size?: 'md' | 'lg' }) {
  if (product.availability === 'coming-soon') return <p className="text-suave italic">Próximamente</p>
  if (product.price === null) return null
  const perDay = pricePerDay(product)
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <p className={size === 'lg' ? 'cifra font-serif text-4xl' : 'cifra font-medium'}>{formatPrice(product.price)}</p>
      {perDay !== null && (
        <p className="cifra text-sm text-suave">
          {perDay.min === perDay.max ? formatPrice(perDay.max) : `${formatPrice(perDay.min)} a ${formatPrice(perDay.max)}`} por día
        </p>
      )}
    </div>
  )
}
