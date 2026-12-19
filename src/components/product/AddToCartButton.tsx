import { useEffect, useState } from 'react'
import { useCart } from '@/state/cart'
import { isPurchasable } from '@/lib/catalog'
import type { Product } from '@/types/catalog'

export function AddToCartButton({ product, className = '', label = 'Agregar' }: { product: Product; className?: string; label?: string }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(t)
  }, [added])

  const text =
    product.availability === 'out-of-stock' ? 'Sin stock'
    : product.availability === 'coming-soon' ? 'Próximamente'
    : added ? 'Agregado'
    : label

  return (
    <button
      type="button"
      disabled={!isPurchasable(product)}
      onClick={() => {
        add(product.slug)
        setAdded(true)
      }}
      aria-live="polite"
      className={`btn btn-primario ${added ? '!bg-verde-oscuro' : ''} ${className}`}
    >
      {text}
    </button>
  )
}
