import { useEffect, useState, type FormEvent } from 'react'
import { formatPrice } from '@/lib/format'
import { abrirArchivo, entrarPanel, fecha, nombreArchivo, panel, subirFactura, type Archivo, type PedidoPanel } from '@/lib/pedidos'
import { usePageTitle } from '@/lib/usePageTitle'

const campo = 'min-h-11 w-full rounded-[var(--radius-tile)] border border-linea bg-fondo px-3 text-[0.95rem] outline-none focus:border-tinta/60'
const SESION = 'el-moringuero:panel-sesion'

/**
 * Panel de pedidos para el vendedor. Se entra con la clave y un código que llega al correo de pedidos.
 * La sesión (12 horas) se guarda solo en esta pestaña; la clave no se guarda.
 */
export function PanelPage() {
  usePageTitle('Pedidos')
  const [clave, setClaveTipeada] = useState('')
  const [codigo, setCodigo] = useState('')
  const [esperandoCodigo, setEsperandoCodigo] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [sesion, setSesion] = useState(() => sessionStorage.getItem(SESION) ?? '')
  const [pedidos, setPedidos] = useState<PedidoPanel[] | null>(null)
  const [estados, setEstados] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [filtro, setFiltro] = useState('')
  // Aviso por pedido después de subir o quitar una factura, y pedido que está subiendo.
  const [avisos, setAvisos] = useState<Record<string, string>>({})
  const [subiendo, setSubiendo] = useState('')

  async function cargar(s = sesion) {
    setError('')
    if (!s) return
    const r = await panel(s)
    const d = await r.json().catch(() => ({}))
    if (!r.ok) {
      setPedidos(null)
      if (r.status === 401) { sessionStorage.removeItem(SESION); setSesion(''); setEsperandoCodigo(false) }
      setError(d.error || 'No pudimos cargar los pedidos.')
      return
    }
    setEstados(d.estados); setPedidos(d.pedidos)
  }

  async function entrar(e: FormEvent) {
    e.preventDefault()
    setError(''); setEnviando(true)
    const r = await entrarPanel(clave, esperandoCodigo ? codigo : undefined).catch(() => null)
    const d = await r?.json().catch(() => ({})) ?? {}
    setEnviando(false)
    if (!r?.ok) { setError(d.error || 'No pudimos entrar.'); return }
    if (!esperandoCodigo) { setEsperandoCodigo(true); return }
    sessionStorage.setItem(SESION, d.sesion)
    setSesion(d.sesion); setClaveTipeada(''); setCodigo(''); setEsperandoCodigo(false)
    cargar(d.sesion)
  }

  function salir() {
    sessionStorage.removeItem(SESION)
    setSesion(''); setPedidos(null)
  }

  // Con una sesión guardada en la pestaña, carga los pedidos al abrir.
  useEffect(() => { if (sesion && !pedidos) cargar() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function cambiar(numero: string, datos: Record<string, string>) {
    const r = await panel(sesion, { numero, ...datos })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) { setError(d.error || 'No se pudo guardar.'); return }
    setPedidos((ps) => ps?.map((p) => (p.numero === numero ? d : p)) ?? null)
  }

  const reemplazar = (numero: string, d: PedidoPanel) => setPedidos((ps) => ps?.map((p) => (p.numero === numero ? d : p)) ?? null)

  /** Sube una factura. Si se pasa `anterior`, la reemplaza: sube la nueva y después quita la vieja. */
  async function factura(p: PedidoPanel, archivo: File | undefined, anterior?: Archivo) {
    if (!archivo) return
    setError(''); setSubiendo(p.numero); setAvisos((a) => ({ ...a, [p.numero]: '' }))
    const r = await subirFactura(sesion, p.numero, archivo)
    let d = await r.json().catch(() => ({}))
    if (r.ok && anterior) {
      const q = await panel(sesion, { numero: p.numero, quitar: anterior.ruta })
      if (q.ok) d = await q.json()
    }
    setSubiendo('')
    if (!r.ok) { setError(d.error || 'No se pudo subir la factura.'); return }
    reemplazar(p.numero, d)
    setAvisos((a) => ({ ...a, [p.numero]: `Factura subida, sin datos ocultos. Le avisamos a ${p.comprador.email} para que la descargue.` }))
  }

  async function quitarFactura(p: PedidoPanel, f: Archivo) {
    if (!window.confirm(`¿Quitar la factura ${nombreArchivo(f, 'del pedido')}? El cliente deja de verla en Mis pedidos.`)) return
    setError('')
    const r = await panel(sesion, { numero: p.numero, quitar: f.ruta })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) { setError(d.error || 'No se pudo quitar la factura.'); return }
    reemplazar(p.numero, d)
    setAvisos((a) => ({ ...a, [p.numero]: 'Factura quitada.' }))
  }

  async function ver(ruta: string) {
    if (!(await abrirArchivo(() => panel(sesion, { archivo: ruta })))) setError('No pudimos abrir el archivo.')
  }

  if (!pedidos) {
    return (
      <section className="seccion contenedor grid max-w-md gap-5">
        <h1 className="titulo-lg">Pedidos</h1>
        {sesion && !error ? <p className="text-suave">Cargando pedidos…</p> : (
        <form onSubmit={entrar} className="grid gap-3">
          {!esperandoCodigo ? (
            <label className="grid gap-1.5 text-[0.9rem] font-bold">Clave del panel
              <input type="password" value={clave} onChange={(e) => setClaveTipeada(e.target.value)} autoComplete="current-password" required className={campo} />
            </label>
          ) : (
            <>
              <p className="text-[0.95rem] text-suave">Te mandamos un código al correo de pedidos. Vence en 15 minutos.</p>
              <label className="grid gap-1.5 text-[0.9rem] font-bold">Código
                <input inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={codigo} onChange={(e) => setCodigo(e.target.value.replace(/\D/g, ''))} required autoFocus className={campo} />
              </label>
            </>
          )}
          <button type="submit" disabled={enviando} className="btn btn-primario">{enviando ? 'Un momento…' : esperandoCodigo ? 'Entrar' : 'Seguir'}</button>
          {esperandoCodigo && <button type="button" onClick={() => { setEsperandoCodigo(false); setCodigo(''); setError('') }} className="text-[0.9rem] underline underline-offset-2">Volver</button>}
        </form>
        )}
        {error && <p role="alert" className="text-[0.95rem] text-[#9a3b20]">{error}</p>}
      </section>
    )
  }

  const visibles = pedidos.filter((p) => !filtro || p.estado === filtro)
  return (
    <section className="seccion contenedor grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="titulo-lg">Pedidos ({pedidos.length})</h1>
        <div className="flex gap-2">
          <select value={filtro} onChange={(e) => setFiltro(e.target.value)} className={campo} aria-label="Filtrar por estado">
            <option value="">Todos</option>
            {Object.entries(estados).map(([id, t]) => <option key={id} value={id}>{t}</option>)}
          </select>
          <button type="button" onClick={() => cargar()} className="btn btn-contorno">Actualizar</button>
          <button type="button" onClick={salir} className="btn btn-contorno">Salir</button>
        </div>
      </div>
      {error && <p role="alert" className="text-[0.95rem] text-[#9a3b20]">{error}</p>}
      {visibles.length === 0 && <p className="text-suave">No hay pedidos.</p>}
      <ul className="grid gap-4">
        {visibles.map((p) => (
          <li key={p.numero} className="grid gap-4 rounded-[var(--radius-tile)] bg-arena p-5 md:grid-cols-[1fr_16rem]">
            <div className="grid content-start gap-2 text-[0.95rem]">
              <p className="flex flex-wrap gap-x-3"><span className="font-bold">{p.numero}</span><span className="text-suave">{fecha(p.creado)}</span><span>{p.pago === 'transferencia' ? 'Transferencia' : 'Mercado Pago'}</span><span className="cifra font-bold">{formatPrice(p.total)}</span></p>
              <p>{p.lineas.map((l) => `${l.cantidad} x ${l.nombre}`).join(' · ')}</p>
              <p>{p.comprador.nombre} · DNI/CUIT {p.comprador.documento || 'sin dato'} · <a className="enlace" href={`mailto:${p.comprador.email}`}>{p.comprador.email}</a> · <a className="enlace" href={`https://wa.me/${p.comprador.telefono.replace(/\D/g, '').replace(/^0/, '').replace(/^(?!54)/, '549')}`} target="_blank" rel="noopener">{p.comprador.telefono}</a></p>
              <p className="text-suave">{p.entrega.tipo === 'retiro' ? 'Retira en Posadas' : `${p.entrega.direccion}, ${p.entrega.ciudad}, ${p.entrega.provinciaNombre || p.entrega.provincia} (${p.entrega.cp})`}</p>
              <Archivos p={p} onVer={ver} onQuitar={(f) => quitarFactura(p, f)} onReemplazar={(f, archivo) => factura(p, archivo, f)} />
              {avisos[p.numero] && <p role="status" className="rounded-[var(--radius-tile)] bg-lima-suave px-4 py-2.5 text-[0.9rem] font-bold text-verde-oscuro">{avisos[p.numero]}</p>}
            </div>
            <div className="grid content-start gap-2">
              <select value={p.estado} onChange={(e) => cambiar(p.numero, { estado: e.target.value })} className={campo} aria-label={`Estado del pedido ${p.numero}`}>
                {Object.entries(estados).map(([id, t]) => <option key={id} value={id}>{t}</option>)}
              </select>
              <input defaultValue={p.seguimiento || ''} placeholder="Número de seguimiento" onBlur={(e) => e.target.value !== (p.seguimiento || '') && cambiar(p.numero, { seguimiento: e.target.value })} className={campo} aria-label={`Seguimiento del pedido ${p.numero}`} />
              <label className={`btn btn-primario cursor-pointer text-[0.8rem] ${subiendo === p.numero ? 'pointer-events-none opacity-60' : ''}`}>
                {subiendo === p.numero ? 'Subiendo' : (p.archivos || []).some((a) => a.tipo === 'factura') ? 'Adjuntar otra factura' : 'Adjuntar factura'}
                <input type="file" accept="application/pdf,image/*" className="sr-only" onChange={(e) => { factura(p, e.currentTarget.files?.[0]); e.currentTarget.value = '' }} />
              </label>
              <input defaultValue={p.notaInterna || ''} placeholder="Nota interna" onBlur={(e) => e.target.value !== (p.notaInterna || '') && cambiar(p.numero, { nota: e.target.value })} className={campo} aria-label={`Nota del pedido ${p.numero}`} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Comprobantes y facturas del pedido, con su nombre y fecha, para verlos ahí mismo. */
function Archivos({ p, onVer, onQuitar, onReemplazar }: { p: PedidoPanel; onVer: (ruta: string) => void; onQuitar: (f: Archivo) => void; onReemplazar: (f: Archivo, archivo: File | undefined) => void }) {
  const archivos = p.archivos || []
  const facturas = archivos.filter((a) => a.tipo === 'factura')
  const comprobantes = archivos.filter((a) => a.tipo === 'comprobante')
  const fila = 'flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-tile)] bg-fondo px-4 py-2.5'
  return (
    <div className="grid gap-2 pt-1">
      <p className="rotulo">Factura</p>
      {facturas.length === 0 && <p className="text-[0.9rem] text-suave">Sin factura todavía.</p>}
      {facturas.map((f) => (
        <div key={f.ruta} className={fila}>
          <span className="text-[0.9rem]"><span className="font-bold">✓ Factura del pedido {p.numero}</span> <span className="text-suave">· subida el {fecha(f.creado)}</span></span>
          <span className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onVer(f.ruta)} className="chip">Ver factura</button>
            <label className="chip cursor-pointer">Reemplazar<input type="file" accept="application/pdf,image/*" className="sr-only" onChange={(e) => { onReemplazar(f, e.currentTarget.files?.[0]); e.currentTarget.value = '' }} /></label>
            <button type="button" onClick={() => onQuitar(f)} className="chip">Quitar</button>
          </span>
        </div>
      ))}
      {p.pago === 'transferencia' && (
        <>
          <p className="rotulo pt-2">Comprobante</p>
          {comprobantes.length === 0 && <p className="text-[0.9rem] text-suave">El cliente todavía no subió el comprobante.</p>}
          {comprobantes.map((c) => (
            <div key={c.ruta} className={fila}>
              <span className="text-[0.9rem]"><span className="font-bold">{nombreArchivo(c, 'Comprobante')}</span> <span className="text-suave">· {fecha(c.creado)}</span></span>
              <button type="button" onClick={() => onVer(c.ruta)} className="chip">Ver comprobante</button>
            </div>
          ))}
        </>
      )}
    </div>
  )
}
