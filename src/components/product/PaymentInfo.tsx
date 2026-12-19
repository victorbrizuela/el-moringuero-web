import { site } from '@/config/site'
import { whatsappLink } from '@/lib/whatsapp'
import { transferDiscountText } from '@/lib/payment'
import { Icon } from '@/components/ui/Icon'
import { ValueOrPending } from '@/components/ui/Pending'

/** Los dos medios de pago, con los datos de la cuenta para transferir y dónde mandar el comprobante. */
export function PaymentInfo() {
  const t = site.payment.transfer
  const rows = [
    { label: 'Alias', value: t.alias },
    { label: 'CBU', value: t.cbu },
    { label: 'Titular', value: t.holder },
    { label: 'Banco', value: t.bank },
  ]
  return (
    <section id="como-pagar" aria-labelledby="como-pagar-titulo" className="scroll-mt-24">
      <h2 id="como-pagar-titulo" className="titulo-lg mb-8">Cómo pagar</h2>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="grid content-start gap-5 rounded-2xl border border-tinta bg-lima-suave p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="titulo-sm">Transferencia</h3>
            <span className="pastilla bg-sol">{transferDiscountText} off</span>
          </div>
          <p>Pagando por transferencia tenés {transferDiscountText} de descuento en todo el pedido.</p>
          <dl className="grid gap-2 rounded-xl bg-fondo/70 p-5">
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[5rem_1fr] gap-3">
                <dt className="font-bold">{r.label}</dt>
                <dd className="cifra break-all"><ValueOrPending value={r.value} label={`${r.label.toLowerCase()} a confirmar`} /></dd>
              </div>
            ))}
          </dl>
          <p className="text-suave">Cuando transfieras, mandanos el comprobante por WhatsApp con tu nombre. Con eso confirmamos el pedido.</p>
          <a href={whatsappLink('Hola, les mando el comprobante de la transferencia de mi pedido.')} target="_blank" rel="noopener" className="btn btn-primario w-fit"><Icon name="chat" className="size-5" />Mandar comprobante</a>
        </div>
        <div className="grid content-start gap-5 rounded-2xl border border-tinta/40 bg-arena p-7 md:p-9">
          <h3 className="titulo-sm">Mercado Pago</h3>
          <p>Pagás con tarjeta de crédito, débito o dinero en cuenta. Te mandamos por WhatsApp el link de pago de tu pedido y el pago queda registrado en Mercado Pago.</p>
          <p className="text-suave">El link es de la cuenta de El Moringuero en Mercado Pago. Revisá que el cobro figure a nombre de la marca antes de pagar.</p>
        </div>
      </div>
    </section>
  )
}
