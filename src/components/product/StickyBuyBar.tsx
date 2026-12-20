import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/format'
import { priceWith } from '@/lib/payment'
import { useCart } from '@/state/cart'
import type { Product } from '@/types/catalog'
import { AddToCartButton } from './AddToCartButton'

/** En celular, cuando el botón principal no se ve (ya pasó, o en pantallas chicas todavía no llegó), aparece una barra fija abajo para agregar al pedido.
 * Se esconde al llegar al pie, para no tapar el aviso legal. */
export function StickyBuyBar({ product, watchId }: { product: Product; watchId: string }) {
  const { payment } = useCart()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = document.getElementById(watchId)
    if (!el) return
    const pie = document.querySelector('footer')
    const check = () => {
      const r = el.getBoundingClientRect()
      const fuera = r.bottom < 0 || r.top > window.innerHeight - 72
      setVisible(fuera && (!pie || pie.getBoundingClientRect().top > window.innerHeight))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [watchId])
  if (product.availability !== 'available') return null
  return (
    <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-linea bg-fondo/95 backdrop-blur transition-transform duration-300 md:hidden ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="contenedor flex items-center justify-between gap-4 py-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
        <div className="min-w-0">
          <p className="truncate font-bold">{product.name}</p>
          {product.price !== null && <p className="cifra text-sm text-suave">{formatPrice(priceWith(product.price, payment))}</p>}
        </div>
        <AddToCartButton product={product} className="btn-chico shrink-0" />
      </div>
    </div>
  )
}
