import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useCart } from '@/state/cart'
import { formatPrice } from '@/lib/format'
import { PEDIDO_KEY, type PedidoTransferencia } from '@/lib/checkout'
import { whatsappLink } from '@/lib/whatsapp'
import { Icon } from '@/components/ui/Icon'
import { usePageTitle } from '@/lib/usePageTitle'

const textos = {
  aprobado: { titulo: '¡Gracias por tu compra!', texto: 'Recibimos tu pago. Te escribimos para coordinar la entrega.' },
  pendiente: { titulo: 'Tu pago está en proceso', texto: 'Mercado Pago nos avisa apenas se acredite. Te escribimos para coordinar la entrega.' },
  rechazado: { titulo: 'No se pudo hacer el pago', texto: 'Tu pedido sigue guardado. Podés probar con otro medio de pago.' },
  transferencia: { titulo: 'Recibimos tu pedido', texto: 'Para terminar, hacé la transferencia y mandanos el comprobante.' },
} as const

/** Página a la que se vuelve después de pagar con Mercado Pago o de confirmar una transferencia. */
export function OrderPage() {
  const [params] = useSearchParams()
  const estado = params.get('estado') as keyof typeof textos | null
  // Sin estado no se llegó desde un pago: no hay nada que mostrar (y no se vacía el carrito).
  if (!estado || !(estado in textos)) return <Navigate to="/tienda" replace />
  return <Pedido estado={estado} numero={params.get('numero') ?? ''} />
}

function Pedido({ estado, numero }: { estado: keyof typeof textos; numero: string }) {
  const t = textos[estado]
  usePageTitle(t.titulo)
  const { clear } = useCart()
  const [pedido] = useState<PedidoTransferencia | null>(() => {
    try { return JSON.parse(sessionStorage.getItem(PEDIDO_KEY) ?? 'null') } catch { return null }
  })
  useEffect(() => { if (estado === 'aprobado' || estado === 'pendiente') clear() }, [estado, clear])
  const transferencia = estado === 'transferencia' && pedido?.numero === numero ? pedido : null

  return (
    <section className="seccion contenedor grid max-w-2xl gap-6">
      <span className="grid size-16 place-items-center rounded-full bg-lima-suave text-verde"><Icon name={estado === 'rechazado' ? 'close' : 'check'} className="size-8" /></span>
      <h1 className="titulo-lg">{t.titulo}</h1>
      {numero && <p className="rotulo">Pedido {numero}</p>}
      <p className="text-lg text-suave">{t.texto}</p>
      {transferencia && (
        <div className="grid gap-4 rounded-[var(--radius-tile)] bg-arena p-6">
          <p className="flex items-baseline justify-between"><span className="font-bold">Total a transferir</span><span className="cifra font-serif text-3xl">{formatPrice(transferencia.total)}</span></p>
          {transferencia.cuenta ? (
            <dl className="grid gap-1 text-[0.95rem]">
              {transferencia.cuenta.alias && <div className="flex justify-between gap-4"><dt>Alias</dt><dd className="font-bold">{transferencia.cuenta.alias}</dd></div>}
              {transferencia.cuenta.cbu && <div className="flex justify-between gap-4"><dt>CBU</dt><dd className="font-bold tabular-nums">{transferencia.cuenta.cbu}</dd></div>}
              {transferencia.cuenta.titular && <div className="flex justify-between gap-4"><dt>Titular</dt><dd>{transferencia.cuenta.titular}</dd></div>}
              {transferencia.cuenta.banco && <div className="flex justify-between gap-4"><dt>Banco</dt><dd>{transferencia.cuenta.banco}</dd></div>}
            </dl>
          ) : (
            <p className="text-[0.95rem] text-suave">Te pasamos los datos de la cuenta por WhatsApp.</p>
          )}
          <a href={whatsappLink(`Hola, les mando el comprobante del pedido ${numero}.\n\n${transferencia.resumen}`)} target="_blank" rel="noopener" className="btn btn-primario w-full"><Icon name="chat" />Enviar comprobante</a>
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        {estado === 'rechazado' ? <Link to="/checkout" className="btn btn-oscuro">Volver al pago</Link> : <Link to="/tienda" className="btn btn-contorno">Seguir comprando</Link>}
      </div>
    </section>
  )
}
