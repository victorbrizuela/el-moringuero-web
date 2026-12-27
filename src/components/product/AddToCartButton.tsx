import { useEffect, useState } from 'react'
import { useCart } from '@/state/cart'
import { getProduct, isPurchasable } from '@/lib/catalog'
import { formatPrice } from '@/lib/format'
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

  // A la venta pero todavía sin precio cargado (por ejemplo, el pote suelto): se consulta.
  if (product.availability === 'available' && product.price === null) {
    // Si existe el pack de 2 con precio, se ofrece ese en lugar de mandar a consultar.
    const par = getProduct(`${product.slug}-x2`)
    if (par && isPurchasable(par)) {
      return <Link to={`/producto/${par.slug}`} className={`btn btn-contorno ${className}`}>Pack x2 · {formatPrice(par.price!)}</Link>
    }
    if (!site.whatsapp) return <Link to="/contacto" className={`btn btn-contorno ${className}`}>Consultar precio</Link>
    return (
      <a href={whatsappLink(`Hola, quería consultar el precio de ${product.name}.`)} target="_blank" rel="noopener" className={`btn btn-contorno ${className}`}>
        Consultar precio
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
