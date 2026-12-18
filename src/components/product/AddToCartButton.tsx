import { useCart } from '@/state/cart'
import { isPurchasable } from '@/lib/catalog'
import type { Product } from '@/types/catalog'

export function AddToCartButton({ product, size = 'md', className = '' }: { product: Product; size?: 'sm' | 'md'; className?: string }) {
  const { add } = useCart()
  const label = product.availability === 'out-of-stock' ? 'Sin stock' : product.availability === 'coming-soon' ? 'Próximamente' : size === 'sm' ? 'Agregar' : 'Agregar al pedido'
  return (
    <button
      type="button"
      disabled={!isPurchasable(product)}
      onClick={() => add(product.slug)}
      className={`btn ${size === 'sm' ? 'btn-contorno btn-chico' : 'btn-primario'} ${className}`}
    >
      {label}
    </button>
  )
}
