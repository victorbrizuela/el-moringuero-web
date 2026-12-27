import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { formatPrice } from '@/lib/format'
import {
  abrirArchivo, descargarArchivo, entrar, fecha, guardarSesion, listarMisPedidos, nombreArchivo, pedirCodigo,
  seguimientoDisponible, sesionGuardada, subirComprobante, verPedido, type Acceso, type PedidoComprador,
} from '@/lib/pedidos'
import { whatsappLink } from '@/lib/whatsapp'
import { Icon } from '@/components/ui/Icon'
import { usePageTitle } from '@/lib/usePageTitle'

const campo = 'min-h-12 w-full rounded-[var(--radius-tile)] border border-linea bg-fondo px-4 text-[1rem] outline-none focus:border-tinta/60'

/**
 * Mis pedidos. El comprador entra con su correo: le llega un código de 6 números y ve todos sus pedidos.
 * El enlace de cada mail (?pedido=…&llave=…) abre ese pedido directo, sin código.
 */
export function MyOrdersPage() {
  usePageTitle('Mis pedidos', 'Seguí tus pedidos de El Moringuero con tu correo.')
  const [params, setParams] = useSearchParams()
  const [activo, setActivo] = useState<boolean | null>(null)
  const [sesion, setSesion] = useState(sesionGuardada)
  const [pedidos, setPedidos] = useState<PedidoComprador[] | null>(null)
  const [abierto, setAbierto] = useState<{ pedido: PedidoComprador; acceso: Acceso } | null>(null)
  const [email, setEmail] = useState(sesion?.email ?? '')
  const [codigoEnviado, setCodigoEnviado] = useState(false)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const [cargandoEnlace, setCargandoEnlace] = useState(Boolean(new URLSearchParams(window.location.search).get('llave')))

  useEffect(() => { seguimientoDisponible().then(setActivo) }, [])

  // Enlace del mail: abre ese pedido directo.
  const numeroEnlace = params.get('pedido') ?? ''
  const llave = params.get('llave') ?? ''
  useEffect(() => {
    if (!activo || !numeroEnlace || !llave) return
    const acceso = { numero: numeroEnlace, llave }
    verPedido(acceso).then((pedido) => setAbierto({ pedido, acceso })).catch((e) => setError(e.message)).finally(() => setCargandoEnlace(false))
  }, [activo, numeroEnlace, llave])

  // Con sesión guardada: lista de pedidos.
  useEffect(() => {
    if (!activo || !sesion || pedidos) return
    listarMisPedidos(sesion.sesion).then((d) => setPedidos(d.pedidos)).catch((e) => { setError(e.message); salir() })
  }, [activo, sesion, pedidos])

  async function mandarCodigo(e: FormEvent) {
    e.preventDefault()
    setCargando(true); setError('')
    try { await pedirCodigo(email.trim()); setCodigoEnviado(true) } catch (err) { setError((err as Error).message) }
    setCargando(false)
  }

  async function ingresar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const codigo = String(new FormData(e.currentTarget).get('codigo') ?? '').replace(/\D/g, '')
    setCargando(true); setError('')
    try {
      const d = await entrar(email.trim(), codigo)
      const s = { sesion: d.sesion, email: d.email }
      guardarSesion(s); setSesion(s); setPedidos(d.pedidos); setCodigoEnviado(false)
    } catch (err) {
      setError((err as Error).message)
    }
    setCargando(false)
  }

  function salir() {
    guardarSesion(null); setSesion(null); setPedidos(null); setAbierto(null); setCodigoEnviado(false)
  }

  // Cada cambio de vista (lista, pedido, ingreso) vuelve arriba.
  useEffect(() => { window.scrollTo(0, 0) }, [abierto, sesion, codigoEnviado])

  function volver() {
    setAbierto(null); setError('')
    if (numeroEnlace) setParams({}, { replace: true })
  }

  const actualizar = (pedido: PedidoComprador) => {
    setAbierto((a) => (a ? { ...a, pedido } : a))
    setPedidos((ps) => ps?.map((p) => (p.numero === pedido.numero ? pedido : p)) ?? ps)
  }

  return (
    <section className="seccion contenedor grid max-w-2xl gap-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid gap-3">
          <h1 className="titulo-lg">Mis pedidos</h1>
          {!sesion && !abierto && activo && !cargandoEnlace && <p className="text-suave">Entrá con el correo que usaste al comprar. Te mandamos un código para ver todos tus pedidos.</p>}
          {sesion && !abierto && <p className="text-suave">{sesion.email}</p>}
        </div>
        {sesion && !abierto && <button type="button" onClick={salir} className="enlace text-[0.95rem]">Salir</button>}
      </div>

      {activo === false && (
        <div className="grid gap-3 rounded-[var(--radius-tile)] bg-arena p-6">
          <p>Muy pronto vas a poder seguir tu pedido desde acá. Mientras tanto, consultalo por WhatsApp con tu número de pedido.</p>
          <a href={whatsappLink('Hola, les escribo por mi pedido.')} target="_blank" rel="noopener" className="btn btn-primario w-fit"><Icon name="chat" />Consultar por WhatsApp</a>
        </div>
      )}

      {activo && !sesion && !abierto && !codigoEnviado && !cargandoEnlace && (
        <form onSubmit={mandarCodigo} className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <label className="grid gap-1.5 text-[0.9rem] font-bold">Correo
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={campo} />
          </label>
          <button type="submit" disabled={cargando} className="btn btn-primario disabled:opacity-60">{cargando ? 'Enviando' : 'Recibir código'}</button>
        </form>
      )}

      {activo && !sesion && !abierto && codigoEnviado && (
        <form onSubmit={ingresar} className="grid gap-4">
          <p className="text-[0.95rem]">Si <span className="font-bold">{email}</span> tiene pedidos, te mandamos un código de 6 números. Si no lo ves en un minuto, revisá Spam o Promociones.</p>
          <div className="grid gap-4 sm:grid-cols-[14rem_auto] sm:items-end">
            <label className="grid gap-1.5 text-[0.9rem] font-bold">Código
              <input name="codigo" required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} className={`${campo} text-center text-[1.3rem] tracking-[.3em]`} />
            </label>
            <button type="submit" disabled={cargando} className="btn btn-primario disabled:opacity-60">{cargando ? 'Entrando' : 'Entrar'}</button>
          </div>
          <button type="button" onClick={() => { setCodigoEnviado(false); setError('') }} className="enlace w-fit text-[0.9rem]">Usar otro correo o pedir otro código</button>
        </form>
      )}

      {activo && cargandoEnlace && !abierto && !error && <p className="text-suave">Abriendo tu pedido…</p>}

      {error && <p role="alert" className="rounded-[var(--radius-tile)] bg-[#f6e3dc] px-5 py-3 text-[0.95rem]">{error}</p>}

      {sesion && !abierto && pedidos && (
        pedidos.length === 0
          ? <p className="text-suave">Todavía no hay pedidos con este correo.</p>
          : <ul className="grid gap-3">
              {pedidos.map((p) => (
                <li key={p.numero}>
                  <button type="button" onClick={() => setAbierto({ pedido: p, acceso: { numero: p.numero, sesion: sesion.sesion } })} className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 rounded-[var(--radius-tile)] bg-arena px-5 py-4 text-left transition-colors hover:bg-lima-suave">
                    <span><span className="font-bold">Pedido {p.numero}</span> <span className="text-suave">· {fecha(p.creado)}</span></span>
                    <span className="cifra justify-self-end font-bold">{formatPrice(p.total)}</span>
                    <span className="text-[0.9rem] text-suave">{p.lineas.map((l) => `${l.cantidad} x ${l.nombre}`).join(' · ')}</span>
                    <span className="pastilla justify-self-end bg-lima-suave text-[0.8rem]">{p.estadoTexto}</span>
                  </button>
                </li>
              ))}
            </ul>
      )}

      {abierto && <Detalle pedido={abierto.pedido} acceso={abierto.acceso} onCambio={actualizar} onError={setError} />}
      {abierto && (sesion || !numeroEnlace) && <button type="button" onClick={volver} className="enlace w-fit">Ver todos mis pedidos</button>}
      {abierto && numeroEnlace && !sesion && <p className="text-[0.95rem] text-suave">¿Querés ver todos tus pedidos? <button type="button" onClick={volver} className="enlace">Entrá con tu correo</button>.</p>}

      <Link to="/tienda" className="btn btn-contorno w-fit">Seguir comprando</Link>
    </section>
  )
}

/** Un pedido: productos, total, entrega, factura, comprobante e historial. */
function Detalle({ pedido, acceso, onCambio, onError }: { pedido: PedidoComprador; acceso: Acceso; onCambio: (p: PedidoComprador) => void; onError: (e: string) => void }) {
  const [subiendo, setSubiendo] = useState(false)
  const [aviso, setAviso] = useState('')

  async function ver(ruta: string) {
    if (!(await abrirArchivo(() => descargarArchivo(acceso, ruta)))) onError('No pudimos abrir el archivo.')
  }

  async function subir(archivo: File | undefined) {
    if (!archivo) return
    setSubiendo(true); onError(''); setAviso('')
    try {
      onCambio(await subirComprobante(acceso, archivo))
      setAviso('Recibimos el comprobante.')
    } catch (err) {
      onError((err as Error).message)
    }
    setSubiendo(false)
  }

  return (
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
  )
}
