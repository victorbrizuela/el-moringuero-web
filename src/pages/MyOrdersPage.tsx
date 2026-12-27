import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { formatPrice } from '@/lib/format'
import { abrirArchivo, buscarPedido, descargarArchivo, fecha, nombreArchivo, seguimientoDisponible, subirComprobante, type PedidoComprador } from '@/lib/pedidos'
import { whatsappLink } from '@/lib/whatsapp'
import { Icon } from '@/components/ui/Icon'
import { usePageTitle } from '@/lib/usePageTitle'

const campo = 'min-h-12 w-full rounded-[var(--radius-tile)] border border-linea bg-fondo px-4 text-[1rem] outline-none focus:border-tinta/60'

/** Mis pedidos: el comprador entra con el número de pedido y el correo, sin cuenta. */
export function MyOrdersPage() {
  usePageTitle('Mis pedidos', 'Seguí tu pedido de El Moringuero con el número de pedido y tu correo.')
  const [params] = useSearchParams()
  const [pedido, setPedido] = useState<PedidoComprador | null>(null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const [subiendo, setSubiendo] = useState(false)
  const [aviso, setAviso] = useState('')
  const [activo, setActivo] = useState<boolean | null>(null)
  useEffect(() => { seguimientoDisponible().then(setActivo) }, [])

  async function buscar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const numero = String(f.get('numero') ?? '').trim().toUpperCase()
    const correo = String(f.get('email') ?? '').trim()
    setCargando(true); setError(''); setAviso('')
    try {
      setPedido(await buscarPedido(numero, correo))
      setEmail(correo)
    } catch (err) {
      setError((err as Error).message)
    }
    setCargando(false)
  }

  async function ver(ruta: string) {
    if (!pedido) return
    if (!(await abrirArchivo(() => descargarArchivo(pedido.numero, email, ruta)))) setError('No pudimos abrir el archivo.')
  }

  async function subir(archivo: File | undefined) {
    if (!archivo || !pedido) return
    setSubiendo(true); setError(''); setAviso('')
    try {
      setPedido(await subirComprobante(pedido.numero, email, archivo))
      setAviso('Recibimos el comprobante.')
    } catch (err) {
      setError((err as Error).message)
    }
    setSubiendo(false)
  }

  return (
    <section className="seccion contenedor grid max-w-2xl gap-8">
      <div className="grid gap-3">
        <h1 className="titulo-lg">Mis pedidos</h1>
        <p className="text-suave">Ingresá el número de pedido y el correo con el que compraste.</p>
      </div>

      {activo === false && (
        <div className="grid gap-3 rounded-[var(--radius-tile)] bg-arena p-6">
          <p>Muy pronto vas a poder seguir tu pedido desde acá. Mientras tanto, consultalo por WhatsApp con tu número de pedido.</p>
          <a href={whatsappLink(`Hola, les escribo por mi pedido ${params.get('numero') ?? ''}.`)} target="_blank" rel="noopener" className="btn btn-primario w-fit"><Icon name="chat" />Consultar por WhatsApp</a>
        </div>
      )}

      {activo && <form onSubmit={buscar} className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="grid gap-1.5 text-[0.9rem] font-bold">Número de pedido
          <input name="numero" required defaultValue={params.get('numero') ?? ''} placeholder="EM-261227-AB12" autoCapitalize="characters" className={campo} />
        </label>
        <label className="grid gap-1.5 text-[0.9rem] font-bold">Correo
          <input name="email" type="email" required autoComplete="email" className={campo} />
        </label>
        <button type="submit" disabled={cargando} className="btn btn-primario disabled:opacity-60">{cargando ? 'Buscando' : 'Ver pedido'}</button>
      </form>}

      {error && <p role="alert" className="rounded-[var(--radius-tile)] bg-[#f6e3dc] px-5 py-3 text-[0.95rem]">{error}</p>}

      {pedido && (
        <article className="grid gap-6 rounded-[var(--radius-tile)] bg-arena p-6 md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="rotulo">Pedido {pedido.numero}</p>
            <span className="pastilla bg-lima-suave">{pedido.estadoTexto}</span>
          </div>
          <ul className="grid gap-2">
            {pedido.lineas.map((l) => (
              <li key={l.slug} className="flex justify-between gap-4"><span>{l.cantidad} x {l.nombre}</span><span className="cifra">{formatPrice(l.precio * l.cantidad)}</span></li>
            ))}
          </ul>
          <dl className="grid gap-1 border-t border-linea pt-4 text-[0.95rem]">
            {pedido.descuento > 0 && <div className="flex justify-between text-suave"><dt>Descuento</dt><dd className="cifra">− {formatPrice(pedido.descuento)}</dd></div>}
            {pedido.envio > 0 && <div className="flex justify-between text-suave"><dt>Envío</dt><dd className="cifra">{formatPrice(pedido.envio)}</dd></div>}
            <div className="flex justify-between font-bold"><dt>Total</dt><dd className="cifra">{formatPrice(pedido.total)}</dd></div>
          </dl>
          <p className="text-[0.95rem]">{pedido.entrega.tipo === 'retiro' ? 'Retiro en Posadas.' : `Envío a ${pedido.entrega.direccion}, ${pedido.entrega.ciudad}.`}</p>
          {pedido.seguimiento && (
            <p className="text-[0.95rem]">Seguimiento de Correo Argentino <span className="font-bold tabular-nums">{pedido.seguimiento}</span>. <a href="https://www.correoargentino.com.ar/formularios/e-commerce" target="_blank" rel="noopener" className="enlace">Seguir el envío</a></p>
          )}

          {pedido.facturas.length > 0 && (
            <div className="grid gap-3 border-t border-linea pt-5">
              <p className="font-bold">Factura</p>
              {pedido.facturas.map((f) => (
                <div key={f.ruta} className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[0.95rem]">{nombreArchivo(f, 'Factura')} <span className="text-suave">· {fecha(f.creado)}</span></span>
                  <button type="button" onClick={() => ver(f.ruta)} className="btn btn-oscuro">Ver factura</button>
                </div>
              ))}
            </div>
          )}

          {pedido.pago === 'transferencia' && (
            <div className="grid gap-3 border-t border-linea pt-5">
              <p className="font-bold">Comprobante de transferencia</p>
              {pedido.comprobantes.map((c) => (
                <div key={c.ruta} className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[0.95rem]"><span className="font-bold">✓ Recibido</span> <span className="text-suave">· {nombreArchivo(c, 'Comprobante')} · {fecha(c.creado)}</span></span>
                  <button type="button" onClick={() => ver(c.ruta)} className="chip">Ver comprobante</button>
                </div>
              ))}
              <label className="btn btn-oscuro w-fit cursor-pointer">
                {subiendo ? 'Subiendo' : pedido.comprobantes.length ? 'Subir otro comprobante' : 'Subir comprobante'}
                <input type="file" accept="image/*,application/pdf" className="sr-only" disabled={subiendo} onChange={(e) => subir(e.currentTarget.files?.[0])} />
              </label>
              <p className="text-[0.85rem] text-suave">Foto o PDF de hasta 4 MB.</p>
              {aviso && <p role="status" className="text-[0.95rem] font-bold text-verde-oscuro">{aviso}</p>}
            </div>
          )}

          {pedido.historial.length > 0 && (
            <ol className="grid gap-1 border-t border-linea pt-5 text-[0.9rem] text-suave">
              {pedido.historial.map((h, i) => <li key={i}>{fecha(h.fecha)} · {h.estado}</li>)}
            </ol>
          )}
          <a href={whatsappLink(`Hola, les escribo por el pedido ${pedido.numero}.`)} target="_blank" rel="noopener" className="enlace w-fit"><Icon name="chat" className="mr-1 inline size-4" />Consultar por este pedido</a>
        </article>
      )}

      <Link to="/tienda" className="btn btn-contorno w-fit">Seguir comprando</Link>
    </section>
  )
}
