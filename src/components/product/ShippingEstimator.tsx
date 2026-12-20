import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/format'
import { packageUnits, quoteShipping, shippingAvailable, type ShippingQuote } from '@/lib/shipping'
import type { CartLine } from '@/state/cart'

/**
 * Cotizador de envío en el pedido. Solo aparece cuando la función de Correo Argentino está configurada;
 * si no, no se muestra nada y el envío se coordina por WhatsApp.
 * Avisa la cotización hacia arriba para sumarla al mensaje del pedido.
 */
export function ShippingEstimator({ lines, onQuote }: { lines: CartLine[]; onQuote: (text: string | null) => void }) {
  const [available, setAvailable] = useState(false)
  const [cp, setCp] = useState('')
  const [estado, setEstado] = useState<'idle' | 'loading'>('idle')
  const [quote, setQuote] = useState<ShippingQuote | null>(null)
  const [error, setError] = useState('')
  const unidades = packageUnits(lines)

  useEffect(() => {
    let vivo = true
    shippingAvailable().then((ok) => vivo && setAvailable(ok))
    return () => {
      vivo = false
    }
  }, [])

  // Si cambia el pedido, la cotización anterior deja de valer.
  useEffect(() => {
    setQuote(null)
    onQuote(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unidades])

  if (!available) return null

  async function cotizar(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setEstado('loading')
    const r = await quoteShipping(cp, unidades)
    setEstado('idle')
    if (typeof r === 'string') {
      setQuote(null)
      setError(r)
      onQuote(null)
      return
    }
    setQuote(r)
    const partes = [r.domicilio !== null && `a domicilio ${formatPrice(r.domicilio)}`, r.sucursal !== null && `a sucursal ${formatPrice(r.sucursal)}`].filter(Boolean)
    onQuote(partes.length ? `Envío a CP ${cp} por Correo Argentino: ${partes.join(', ')}.` : null)
  }

  return (
    <div className="grid gap-2">
      <form onSubmit={cotizar} className="flex gap-2">
        <label className="sr-only" htmlFor="cp-envio">Código postal</label>
        <input
          id="cp-envio"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={4}
          value={cp}
          onChange={(e) => setCp(e.target.value.replace(/\D/g, ''))}
          placeholder="Código postal"
          className="min-h-11 min-w-0 flex-1 rounded-full border border-linea bg-fondo px-4 text-[0.95rem] outline-none focus:border-tinta/50"
        />
        <button type="submit" disabled={cp.length !== 4 || estado === 'loading'} className="btn btn-contorno btn-chico min-h-11 disabled:opacity-50">
          {estado === 'loading' ? 'Calculando' : 'Calcular envío'}
        </button>
      </form>
      {error && <p className="text-[0.9rem] text-suave">{error}</p>}
      {quote && (
        <dl className="grid gap-1 text-[0.95rem]">
          {quote.domicilio !== null && (
            <div className="flex justify-between"><dt>Envío a domicilio</dt><dd className="cifra">{formatPrice(quote.domicilio)}</dd></div>
          )}
          {quote.sucursal !== null && (
            <div className="flex justify-between"><dt>Retiro en sucursal del Correo</dt><dd className="cifra">{formatPrice(quote.sucursal)}</dd></div>
          )}
          <p className="text-[0.8rem] text-suave">Cotización de Correo Argentino. El envío se paga aparte y lo confirmamos por WhatsApp.</p>
        </dl>
      )}
    </div>
  )
}
