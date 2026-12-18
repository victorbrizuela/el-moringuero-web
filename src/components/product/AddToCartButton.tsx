import { useEffect, useState } from 'react'
import { useCart } from '@/state/cart'
import { isPurchasable } from '@/lib/catalog'
import type { Product } from '@/types/catalog'

export function AddToCartButton({ product, size = 'md', className = '' }: { product: Product; size?: 'sm' | 'md'; className?: string }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(t)
  }, [added])

  const label =
    product.availability === 'out-of-stock' ? 'Sin stock'
    : product.availability === 'coming-soon' ? 'Próximamente'
    : added ? 'Agregado'
    : size === 'sm' ? 'Agregar' : 'Agregar al pedido'

  return (
    <button
      type="button"
      disabled={!isPurchasable(product)}
      onClick={() => {
        add(product.slug)
        setAdded(true)
      }}
      aria-live="polite"
      className={`btn ${size === 'sm' ? 'btn-contorno btn-chico' : 'btn-primario'} ${added && size === 'sm' ? '!border-verde !bg-verde !text-papel' : ''} ${className}`}
    >
      {label}
    </button>
  )
}
