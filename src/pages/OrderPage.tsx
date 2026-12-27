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
  pendiente: { titulo: 'Tu pago está en proceso', texto: 'Apenas se acredite, te escribimos para coordinar la entrega.' },
  rechazado: { titulo: 'No se pudo hacer el pago', texto: 'Tu pedido quedó guardado. Probá con otro medio de pago.' },
  transferencia: { titulo: 'Recibimos tu pedido', texto: 'Tu pedido quedó reservado. Lo despachamos cuando se acredite la transferencia.' },
} as const

/** Página a la que se vuelve después de pagar con Mercado Pago o de confirmar una transferencia. */
export function OrderPage() {
  const [params] = useSearchParams()
  const estado = params.get('estado') as keyof typeof textos | null
  // Sin estado no se llegó desde un pago: no hay nada que mostrar (y no se vacía el carrito).
  if (!estado || !(estado in textos)) return <Navigate to="/tienda" replace />
  return <Pedido estado={estado} numero={params.get('numero') ?? ''} llave={params.get('llave') ?? ''} />
}

function Pedido({ estado, numero, llave }: { estado: keyof typeof textos; numero: string; llave: string }) {
  const enlace = llave ? `/mis-pedidos?pedido=${numero}&llave=${llave}` : '/mis-pedidos'
  const t = textos[estado]
  usePageTitle(t.titulo)
  const { clear } = useCart()
  const [pedido] = useState<PedidoTransferencia | null>(() => {
    try { return JSON.parse(localStorage.getItem(PEDIDO_KEY) ?? sessionStorage.getItem(PEDIDO_KEY) ?? 'null') } catch { return null }
  })
  useEffect(() => { if (estado === 'aprobado' || estado === 'pendiente') clear() }, [estado, clear])
  const transferencia = estado === 'transferencia' && pedido?.numero === numero ? pedido : null
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const texto = transferencia?.retiro ? 'Tu pedido quedó reservado. Lo preparamos cuando se acredite la transferencia y te escribimos para coordinar el retiro en Posadas.' : t.texto

  return (
    <section className="seccion contenedor grid max-w-2xl gap-6">
      <span className="grid size-16 place-items-center rounded-full bg-lima-suave text-verde"><Icon name={estado === 'rechazado' ? 'close' : 'check'} className="size-8" /></span>
      <h1 className="titulo-lg">{t.titulo}</h1>
      {numero && <p className="rotulo">Pedido {numero}</p>}
      <p className="text-lg text-suave">{texto}</p>
      {transferencia && (
        <div className="grid gap-5 rounded-[var(--radius-tile)] bg-arena p-6 md:p-8">
          <div className="grid gap-1">
            <p className="rotulo">Paso 1 · Transferí</p>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-bold">Total a transferir</span>
              <span className="cifra font-serif text-3xl">{formatPrice(transferencia.total)}</span>
            </div>
          </div>
          {transferencia.cuenta ? (
            <dl className="grid gap-2">
              {transferencia.cuenta.alias && <Dato etiqueta="Alias" valor={transferencia.cuenta.alias} />}
              {transferencia.cuenta.cbu && <Dato etiqueta="CBU" valor={transferencia.cuenta.cbu} />}
              {transferencia.cuenta.titular && <Dato etiqueta="Titular" valor={transferencia.cuenta.titular} copiar={false} />}
              {transferencia.cuenta.banco && <Dato etiqueta="Banco" valor={transferencia.cuenta.banco} copiar={false} />}
              <Dato etiqueta="Monto" valor={String(Math.round(transferencia.total))} mostrar={formatPrice(transferencia.total)} />
            </dl>
          ) : (
            <p className="text-[0.95rem] text-suave">Te escribimos con los datos de la cuenta.</p>
          )}
          <div className="grid gap-3 border-t border-linea pt-5">
            <p className="rotulo">Paso 2 · Mandanos el comprobante</p>
            <p className="text-[0.95rem] text-suave">Subilo en Mis pedidos o mandalo por WhatsApp con el número {numero}.</p>
            <div className="flex flex-wrap gap-3">
              <Link to={enlace} className="btn btn-primario">Subir comprobante</Link>
              <a href={whatsappLink(`Hola, les mando el comprobante del pedido ${numero}.\n\n${transferencia.resumen}`)} target="_blank" rel="noopener" className="btn btn-contorno"><Icon name="chat" />Por WhatsApp</a>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        {estado === 'rechazado' ? <Link to="/checkout" className="btn btn-oscuro">Volver al pago</Link> : <Link to="/tienda" className="btn btn-contorno">Seguir comprando</Link>}
        {numero && estado !== 'rechazado' && <Link to={enlace} className="btn btn-contorno">Ver mi pedido</Link>}
      </div>
    </section>
  )
}

/** Una fila de los datos de la cuenta, con botón para copiar. */
function Dato({ etiqueta, valor, mostrar, copiar = true }: { etiqueta: string; valor: string; mostrar?: string; copiar?: boolean }) {
  const [copiado, setCopiado] = useState(false)
  async function copiarValor() {
    try {
      await navigator.clipboard.writeText(valor)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1800)
    } catch {
      setCopiado(false)
    }
  }
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl bg-fondo px-4 py-3">
      <div className="grid min-w-0">
        <dt className="text-[0.8rem] text-suave">{etiqueta}</dt>
        <dd className="font-bold break-all tabular-nums">{mostrar ?? valor}</dd>
      </div>
      {copiar && (
        <button type="button" onClick={copiarValor} className="chip shrink-0" aria-label={`Copiar ${etiqueta.toLowerCase()}`}>
          {copiado ? 'Copiado' : 'Copiar'}
        </button>
      )}
    </div>
  )
}
