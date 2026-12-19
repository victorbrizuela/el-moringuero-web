import { useId } from 'react'
import { useCart, type PaymentMethod } from '@/state/cart'
import { formatPrice } from '@/lib/format'
import { priceWith, transferDiscountText } from '@/lib/payment'

/**
 * Elección del medio de pago en recuadros redondeados, uno por opción.
 * La transferencia va resaltada en lima porque tiene descuento. La elección se guarda en el pedido.
 */
export function PaymentChoice({ price, compact = false }: { price: number | null; compact?: boolean }) {
  const { payment, setPayment } = useCart()
  // Nombre propio por instancia: la ficha y el panel del pedido muestran la elección a la vez y no pueden compartir grupo.
  const name = useId()
  const options: { id: PaymentMethod; title: string; note: string }[] = [
    { id: 'transferencia', title: 'Transferencia', note: `${transferDiscountText} de descuento. Mandás el comprobante por WhatsApp.` },
    { id: 'mercadopago', title: 'Mercado Pago', note: 'Tarjeta, débito o dinero en cuenta, con el link que te pasamos.' },
  ]
  return (
    <fieldset className="grid gap-2 md:gap-3">
      <legend className="sr-only">Elegí cómo pagar</legend>
      {options.map((o) => {
        const selected = payment === o.id
        const best = o.id === 'transferencia'
        return (
          <label key={o.id} className={`grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-4 rounded-2xl max-md:gap-x-3 max-md:px-4 border px-5 transition-colors ${compact ? 'py-3' : 'py-3 md:py-4'} ${best ? 'bg-lima-suave' : 'bg-arena/60'} ${selected ? 'border-tinta' : 'border-tinta/30 hover:border-tinta/70'}`}>
            <input type="radio" name={name} checked={selected} onChange={() => setPayment(o.id)} className="size-5 accent-[var(--color-verde-oscuro)]" />
            <span className="grid gap-0.5">
              <span className="flex flex-wrap items-center gap-2 text-[1.1rem] font-bold">
                {o.title}
                {best && <span className="pastilla bg-sol !min-h-5 !px-2 !text-[0.68rem]">Mejor precio</span>}
              </span>
              {!compact && <span className="hidden text-[0.88rem] text-suave md:block">{o.note}</span>}
            </span>
            {price !== null && (
              <span className="grid justify-items-end text-right">
                <span className="cifra text-[1.1rem] font-bold">{formatPrice(priceWith(price, o.id))}</span>
                {best && <s className="cifra text-[0.82rem] text-suave">{formatPrice(price)}</s>}
              </span>
            )}
          </label>
        )
      })}
    </fieldset>
  )
}
