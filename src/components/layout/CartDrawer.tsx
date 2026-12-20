import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '@/state/cart'
import { formatPrice } from '@/lib/format'
import { PaymentChoice } from '@/components/product/PaymentChoice'
import { TransferDetails } from '@/components/product/TransferDetails'
import { ShippingEstimator } from '@/components/product/ShippingEstimator'
import { orderMessage, whatsappLink } from '@/lib/whatsapp'
import { site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'
import { ProductImage } from '@/components/ui/ProductImage'
import { Pending } from '@/components/ui/Pending'
import { featuredProducts } from '@/lib/catalog'

/** Panel lateral del pedido. El pedido se cierra por WhatsApp. */
export function CartDrawer() {
  const { lines, total, totalToPay, payment, isOpen, close, setQuantity, add } = useCart()
  const [envio, setEnvio] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // Cerrar con Escape. close se lee desde una ref para que el efecto dependa solo de isOpen.
  const closeFn = useRef(close)
  closeFn.current = close

  useEffect(() => {
    if (!isOpen) return
    // Al abrir, el foco pasa al panel; al cerrar, vuelve a donde estaba.
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeFn.current()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [isOpen])

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? '' : 'pointer-events-none'}`} aria-hidden={!isOpen}>
      <div onClick={close} className={`absolute inset-0 bg-tinta/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} />
      <aside role="dialog" aria-modal="true" aria-label="Tu pedido" className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-fondo shadow-2xl transition-transform duration-500 ease-[var(--ease-suave)] ${isOpen ? 'translate-x-0' : 'invisible translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-linea px-6 py-5">
          <h2 className="titulo-sm">Tu pedido</h2>
          <button ref={closeRef} onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-arena" aria-label="Cerrar">
            <Icon name="close" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col gap-8 overflow-y-auto p-6">
            <div className="grid gap-4 pt-6 text-center">
              <p className="font-serif text-2xl">Tu pedido está vacío</p>
              <p className="text-suave">Elegí tus productos en la tienda. Después confirmamos el pedido por WhatsApp.</p>
              <Link to="/tienda" onClick={close} className="btn btn-primario mx-auto mt-2">Ir a la tienda</Link>
            </div>
            <div className="grid gap-3 border-t border-linea pt-6">
              <p className="rotulo">Lo más elegido</p>
              <ul className="grid gap-3">
                {featuredProducts(3).map((p) => (
                  <li key={p.slug} className="grid grid-cols-[4rem_1fr_auto] items-center gap-4">
                    <ProductImage src={p.images[0]} alt="" size="64px" className="rounded-md" />
                    <Link to={`/producto/${p.slug}`} onClick={close} className="grid leading-snug hover:underline">
                      <span className="font-bold">{p.name}</span>
                      {p.price !== null && <span className="cifra text-sm text-suave">{formatPrice(p.price)}</span>}
                    </Link>
                    <button type="button" onClick={() => add(p.slug)} className="btn btn-contorno btn-chico" aria-label={`Agregar ${p.name}`}>Agregar</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-linea overflow-y-auto px-6">
              {lines.map(({ product, quantity }) => (
                <li key={product.slug} className="grid grid-cols-[5rem_1fr] gap-4 py-5">
                  <ProductImage src={product.images[0]} alt={product.name} size="80px" className="rounded-md" />
                  <div className="grid content-between gap-2">
                    <div>
                      <p className="font-bold leading-snug">{product.name}</p>
                      <p className="text-sm text-suave">{product.presentation}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-linea">
                        <button className="grid size-9 place-items-center" onClick={() => setQuantity(product.slug, quantity - 1)} aria-label="Quitar uno"><Icon name="minus" className="size-4" /></button>
                        <span className="w-6 text-center text-sm tabular-nums">{quantity}</span>
                        <button className="grid size-9 place-items-center" onClick={() => setQuantity(product.slug, quantity + 1)} aria-label="Sumar uno"><Icon name="plus" className="size-4" /></button>
                      </div>
                      <p className="tabular-nums">{formatPrice((product.price ?? 0) * quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 border-t border-linea bg-papel px-6 py-6">
              <PaymentChoice price={null} compact />
              <dl className="grid gap-1">
                {totalToPay !== total && (
                  <div className="flex items-baseline justify-between text-suave">
                    <dt>Subtotal</dt>
                    <dd className="cifra"><s>{formatPrice(total)}</s></dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between">
                  <dt className="font-bold">Total {payment === 'transferencia' ? 'por transferencia' : 'con Mercado Pago'}</dt>
                  <dd className="cifra font-serif text-3xl">{formatPrice(totalToPay)}</dd>
                </div>
              </dl>
              <ShippingEstimator lines={lines} onQuote={setEnvio} />
              {payment === 'transferencia' && <TransferDetails />}
              <p className="text-sm text-suave">{payment === 'transferencia' ? 'Una vez hecha la transferencia, envianos el comprobante por WhatsApp para confirmar el pedido.' : 'Te enviamos por WhatsApp el link de pago de Mercado Pago.'} Por ese mismo medio coordinamos la entrega.</p>
              <a href={whatsappLink(orderMessage(lines, total, payment, totalToPay, envio))} target="_blank" rel="noopener" className="btn btn-primario w-full max-sm:text-[0.86rem] max-sm:tracking-[.1em]">
                <Icon name="chat" /> Enviar pedido por WhatsApp
              </a>
              {!site.whatsapp && <p className="text-center"><Pending label="falta el número de WhatsApp" /></p>}
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
