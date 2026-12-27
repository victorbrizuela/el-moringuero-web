import { useEffect, useState } from 'react'
import { useCart } from '@/state/cart'
import { isPurchasable } from '@/lib/catalog'
import type { Product } from '@/types/catalog'
import { Link } from 'react-router-dom'
import { whatsappLink } from '@/lib/whatsapp'
import { site } from '@/config/site'

export function AddToCartButton({ product, className = '', label = 'Agregar' }: { product: Product; className?: string; label?: string }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(t)
  }, [added])

  // A la venta pero todavía sin precio cargado (por ejemplo, el pote suelto): se consulta, con el
  // mismo botón que el resto para que la grilla se vea pareja.
  if (product.availability === 'available' && product.price === null) {
    const clase = `btn btn-primario ${className}`
    if (!site.whatsapp) return <Link to="/contacto" className={clase}>Consultar</Link>
    return (
      <a href={whatsappLink(`Hola, quería consultar el precio de ${product.name}.`)} target="_blank" rel="noopener" className={clase}>
        Consultar
      </a>
    )
  }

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
