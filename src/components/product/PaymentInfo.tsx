import { whatsappLink } from '@/lib/whatsapp'
import { transferDiscountText } from '@/lib/payment'
import { Icon } from '@/components/ui/Icon'

/**
 * Los dos medios de pago. Los datos de la cuenta no se muestran acá: aparecen en el pedido
 * cuando se elige transferencia (ver TransferDetails).
 */
export function PaymentInfo() {
  return (
    <section id="como-pagar" aria-labelledby="como-pagar-titulo" className="scroll-mt-24">
      <h2 id="como-pagar-titulo" className="titulo-lg mb-8">Cómo pagar</h2>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="grid content-start gap-5 rounded-[var(--radius-tile)] border border-tinta bg-lima-suave p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="titulo-sm">Transferencia</h3>
            <span className="pastilla bg-sol">{transferDiscountText} off</span>
          </div>
          <p>Pagando por transferencia tenés un {transferDiscountText} de descuento sobre el total del pedido.</p>
          <p>Al confirmar el pedido te mostramos los datos de la cuenta. Después nos mandás el comprobante.</p>
          <a href={whatsappLink('Hola, les mando el comprobante de la transferencia de mi pedido.')} target="_blank" rel="noopener" className="btn btn-primario w-fit"><Icon name="chat" className="size-5" />Enviar comprobante</a>
        </div>
        <div className="grid content-start gap-5 rounded-[var(--radius-tile)] border border-tinta/40 bg-arena p-7 md:p-9">
          <h3 className="titulo-sm">Mercado Pago</h3>
          <p>Tarjetas de crédito y débito o dinero en cuenta. El pago se hace en el sitio de Mercado Pago, que no comparte con nosotros los datos de tu tarjeta.</p>
        </div>
      </div>
    </section>
  )
}
