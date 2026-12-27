import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '@/state/cart'
import { formatPrice } from '@/lib/format'
import { crearPago, crearPedido, PEDIDO_KEY, type Entrega } from '@/lib/checkout'
import { PaymentChoice } from '@/components/product/PaymentChoice'
import { ProductImage } from '@/components/ui/ProductImage'
import { mercadoLibreLink } from '@/config/site'
import { usePageTitle } from '@/lib/usePageTitle'
import provincias from '@/data/provincias.json'
import { shippingKey, quoteShipping, shippingAvailable } from '@/lib/shipping'
import { recordarPedido } from '@/lib/pedidos'

const campo = 'min-h-12 w-full rounded-[var(--radius-tile)] border border-linea bg-fondo px-4 text-[1rem] outline-none focus:border-tinta/60'

function Campo({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-1.5 text-[0.9rem] font-bold">{label}{children}</label>
}

export function CheckoutPage() {
  usePageTitle('Finalizar compra')
  const { lines, total, totalToPay, payment, clear } = useCart()
  const navigate = useNavigate()
  const [tipo, setTipo] = useState<Entrega['tipo']>('envio')
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // Costo del envío a domicilio cotizado con Correo Argentino. El servidor lo vuelve a calcular al cobrar.
  const [cotizador, setCotizador] = useState(false)
  const [envio, setEnvio] = useState<{ cp: string; precio: number | null; error?: string } | null>(null)
  const clave = shippingKey(lines)
  useEffect(() => {
    let vivo = true
    shippingAvailable().then((ok) => vivo && setCotizador(ok))
    return () => {
      vivo = false
    }
  }, [])
  useEffect(() => setEnvio(null), [clave])

  async function cotizarCp(valor: string) {
    const cp = valor.replace(/\D/g, '').slice(0, 4)
    if (!cotizador || cp.length !== 4 || envio?.cp === cp) return
    setEnvio({ cp, precio: null })
    const r = await quoteShipping(cp, lines)
    setEnvio(typeof r === 'string' ? { cp, precio: null, error: r } : { cp, precio: r.domicilio, error: r.domicilio === null ? 'Sin tarifa a domicilio para ese código postal.' : undefined })
  }
  const costoEnvio = tipo === 'envio' && envio?.precio ? envio.precio : 0

  if (!lines.length) {
    return (
      <section className="seccion contenedor grid max-w-xl justify-items-start gap-4">
        <h1 className="titulo-lg">Tu pedido está vacío</h1>
        <Link to="/tienda" className="btn btn-oscuro">Ir a la tienda</Link>
      </section>
    )
  }

  async function confirmar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const v = (k: string) => String(f.get(k) ?? '')
    const comprador = { nombre: v('nombre'), email: v('email'), telefono: v('telefono'), documento: v('documento') }
    const entrega: Entrega = tipo === 'retiro' ? { tipo } : { tipo, calle: v('calle'), numero: v('numero'), piso: v('piso'), depto: v('depto'), ciudad: v('ciudad'), provincia: v('provincia'), cp: v('cp') }
    setEnviando(true)
    setError(null)
    try {
      if (payment === 'mercadopago') {
        const { url, numero } = await crearPago(lines, comprador, entrega)
        recordarPedido(numero, comprador.email)
        window.location.assign(url)
        return
      }
      const pedido = await crearPedido(lines, comprador, entrega)
      localStorage.setItem(PEDIDO_KEY, JSON.stringify(pedido))
      recordarPedido(pedido.numero, comprador.email)
      // Primero se pasa a la página del pedido y después se vacía el carrito, así no se ve "Tu pedido está vacío".
      navigate(`/pedido?estado=transferencia&numero=${pedido.numero}`)
      clear()
    } catch (err) {
      setError((err as Error).message)
      setEnviando(false)
    }
  }

  return (
    <section className="seccion pt-10">
      <div className="contenedor grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <form onSubmit={confirmar} className="grid content-start gap-10">
          <h1 className="titulo-lg">Finalizar compra</h1>

          <fieldset className="grid gap-4">
            <legend className="titulo-sm mb-4">Tus datos</legend>
            <Campo label="Nombre y apellido"><input name="nombre" required autoComplete="name" minLength={3} maxLength={80} className={campo} /></Campo>
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo label="Correo"><input name="email" type="email" required autoComplete="email" maxLength={120} className={campo} /></Campo>
              <Campo label="Teléfono"><input name="telefono" type="tel" required autoComplete="tel" minLength={8} maxLength={30} className={campo} /></Campo>
            </div>
            <Campo label="DNI o CUIT"><input name="documento" required inputMode="numeric" pattern="[0-9]{7,11}" maxLength={11} title="Entre 7 y 11 números, sin puntos ni guiones" onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '') }} className={campo} /></Campo>
          </fieldset>

          <fieldset className="grid gap-4">
            <legend className="titulo-sm mb-4">Entrega</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {([['envio', 'Envío a domicilio', 'A todo el país.'], ['retiro', 'Retiro en Posadas', 'Sin costo.']] as const).map(([id, t, n]) => (
                <label key={id} className={`grid cursor-pointer gap-0.5 rounded-[var(--radius-tile)] border px-5 py-3 ${tipo === id ? 'border-tinta bg-arena' : 'border-tinta/30 bg-arena/50'}`}>
                  <span className="flex items-center gap-3 font-bold"><input type="radio" name="tipo" checked={tipo === id} onChange={() => setTipo(id)} className="accent-[var(--color-verde)]" />{t}</span>
                  <span className="pl-7 text-[0.9rem] text-suave">{n}</span>
                </label>
              ))}
            </div>
            {tipo === 'envio' && (
              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-[1fr_7rem]">
                  <Campo label="Calle"><input name="calle" required autoComplete="address-line1" maxLength={80} className={campo} /></Campo>
                  <Campo label="Número"><input name="numero" required inputMode="numeric" maxLength={10} className={campo} /></Campo>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-[7rem_7rem]">
                  <Campo label="Piso (opcional)"><input name="piso" maxLength={6} className={campo} /></Campo>
                  <Campo label="Depto (opcional)"><input name="depto" maxLength={6} className={campo} /></Campo>
                </div>
                <div className="grid gap-4 sm:grid-cols-[1fr_1fr_8rem]">
                  <Campo label="Ciudad"><input name="ciudad" required autoComplete="address-level2" maxLength={60} className={campo} /></Campo>
                  <Campo label="Provincia">
                    <select name="provincia" required autoComplete="address-level1" defaultValue="" className={campo}>
                      <option value="" disabled>Elegí</option>
                      {Object.entries(provincias).sort((a, b) => a[1].localeCompare(b[1], 'es')).map(([codigo, nombre]) => <option key={codigo} value={codigo}>{nombre}</option>)}
                    </select>
                  </Campo>
                  <Campo label="Código postal"><input name="cp" required autoComplete="postal-code" inputMode="numeric" onBlur={(e) => cotizarCp(e.currentTarget.value)} onChange={(e) => e.currentTarget.value.replace(/\D/g, '').length === 4 && cotizarCp(e.currentTarget.value)} pattern="[A-Za-z]?[0-9]{4}[A-Za-z]{0,3}" maxLength={8} className={campo} /></Campo>
                </div>
              </div>
            )}
          </fieldset>

          <fieldset className="grid gap-4">
            <legend className="titulo-sm mb-4">Pago</legend>
            <PaymentChoice price={null} />
          </fieldset>

          {error && <p role="alert" className="rounded-[var(--radius-tile)] bg-[#f6e3dc] px-5 py-3 text-[0.95rem]">{error}</p>}
          <div className="grid gap-3">
            <button type="submit" disabled={enviando} className="btn btn-primario w-full disabled:opacity-60 sm:w-fit">
              {enviando ? 'Procesando' : payment === 'mercadopago' ? 'Pagar con Mercado Pago' : 'Confirmar pedido'}
            </button>
            <p className="text-[0.85rem] text-suave">
              {payment === 'mercadopago' ? 'Pagá de forma segura con Mercado Pago.' : '5 % de descuento. Al confirmar ves los datos de la cuenta.'}{' '}
              Usamos tus datos solo para este pedido. <Link to="/privacidad" className="underline underline-offset-2">Privacidad</Link>
            </p>
          </div>
        </form>

        <aside className="grid content-start gap-5 self-start rounded-[var(--radius-tile)] bg-papel p-6 lg:sticky lg:top-32">
          <h2 className="titulo-sm">Tu pedido</h2>
          <ul className="grid gap-4">
            {lines.map(({ product, quantity }) => (
              <li key={product.slug} className="grid grid-cols-[4rem_1fr_auto] items-center gap-4">
                <ProductImage src={product.images[0]} alt="" size="64px" className="rounded-md" />
                <span className="leading-snug"><span className="font-bold">{product.name}</span><br /><span className="text-sm text-suave">{quantity} x {formatPrice(product.price ?? 0)}</span></span>
                <span className="cifra">{formatPrice((product.price ?? 0) * quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="grid gap-1 border-t border-linea pt-4">
            {totalToPay !== total && <div className="flex justify-between text-suave"><dt>Subtotal</dt><dd className="cifra"><s>{formatPrice(total)}</s></dd></div>}
            {costoEnvio > 0 && <div className="flex justify-between text-suave"><dt>Envío por Correo Argentino</dt><dd className="cifra">{formatPrice(costoEnvio)}</dd></div>}
            <div className="flex items-baseline justify-between"><dt className="font-bold">Total</dt><dd className="cifra font-serif text-3xl">{formatPrice(totalToPay + costoEnvio)}</dd></div>
            {tipo === 'envio' && !costoEnvio && (
              <dd className="text-[0.85rem] text-suave">
                {envio && !envio.error && envio.precio === null ? 'Calculando el envío…' : cotizador ? 'Ingresá tu código postal para ver el costo del envío.' : 'El envío se suma según el destino.'}
              </dd>
            )}
          </dl>
          <a href={mercadoLibreLink} target="_blank" rel="noopener" className="enlace text-[0.9rem]">También podés comprar en Mercado Libre</a>
        </aside>
      </div>
    </section>
  )
}
