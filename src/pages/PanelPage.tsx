import { useState, type FormEvent } from 'react'
import { formatPrice } from '@/lib/format'
import { fecha, panel, subirFactura, type PedidoPanel } from '@/lib/pedidos'
import { usePageTitle } from '@/lib/usePageTitle'

const campo = 'min-h-11 w-full rounded-[var(--radius-tile)] border border-linea bg-fondo px-3 text-[0.95rem] outline-none focus:border-tinta/60'
const CLAVE = 'el-moringuero:panel'

/** Panel de pedidos para el vendedor. La clave se guarda solo en esta pestaña. */
export function PanelPage() {
  usePageTitle('Pedidos')
  const [clave, setClave] = useState(() => sessionStorage.getItem(CLAVE) ?? '')
  const [pedidos, setPedidos] = useState<PedidoPanel[] | null>(null)
  const [estados, setEstados] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [filtro, setFiltro] = useState('')

  async function cargar(c = clave) {
    setError('')
    const r = await panel(c)
    const d = await r.json().catch(() => ({}))
    if (!r.ok) { setError(d.error || 'No pudimos cargar los pedidos.'); setPedidos(null); return }
    sessionStorage.setItem(CLAVE, c)
    setEstados(d.estados); setPedidos(d.pedidos)
  }

  async function cambiar(numero: string, datos: Record<string, string>) {
    const r = await panel(clave, { numero, ...datos })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) { setError(d.error || 'No se pudo guardar.'); return }
    setPedidos((ps) => ps?.map((p) => (p.numero === numero ? d : p)) ?? null)
  }

  async function factura(numero: string, archivo: File | undefined) {
    if (!archivo) return
    setError('')
    const r = await subirFactura(clave, numero, archivo)
    const d = await r.json().catch(() => ({}))
    if (!r.ok) { setError(d.error || 'No se pudo subir la factura.'); return }
    setPedidos((ps) => ps?.map((p) => (p.numero === numero ? d : p)) ?? null)
  }

  async function verArchivo(archivo: string) {
    const r = await panel(clave, { archivo })
    if (!r.ok) { setError('No pudimos abrir el comprobante.'); return }
    window.open(URL.createObjectURL(await r.blob()), '_blank', 'noopener')
  }

  if (!pedidos) {
    return (
      <section className="seccion contenedor grid max-w-md gap-5">
        <h1 className="titulo-lg">Pedidos</h1>
        <form onSubmit={(e: FormEvent) => { e.preventDefault(); cargar() }} className="grid gap-3">
          <label className="grid gap-1.5 text-[0.9rem] font-bold">Clave del panel
            <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} autoComplete="current-password" required className={campo} />
          </label>
          <button type="submit" className="btn btn-primario">Entrar</button>
        </form>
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
              {((p.comprobantes || []).length > 0 || (p.facturas || []).length > 0) && (
                <p className="flex flex-wrap gap-2">
                  {(p.comprobantes || []).map((c, i) => <button key={c} type="button" onClick={() => verArchivo(c)} className="chip">Comprobante {i + 1}</button>)}
                  {(p.facturas || []).map((c, i) => <button key={c} type="button" onClick={() => verArchivo(c)} className="chip">Factura {i + 1}</button>)}
                </p>
              )}
            </div>
            <div className="grid content-start gap-2">
              <select value={p.estado} onChange={(e) => cambiar(p.numero, { estado: e.target.value })} className={campo} aria-label={`Estado del pedido ${p.numero}`}>
                {Object.entries(estados).map(([id, t]) => <option key={id} value={id}>{t}</option>)}
              </select>
              <input defaultValue={p.seguimiento || ''} placeholder="Número de seguimiento" onBlur={(e) => e.target.value !== (p.seguimiento || '') && cambiar(p.numero, { seguimiento: e.target.value })} className={campo} aria-label={`Seguimiento del pedido ${p.numero}`} />
              <label className="btn btn-contorno cursor-pointer text-[0.8rem]">
                {(p.facturas || []).length ? 'Adjuntar otra factura' : 'Adjuntar factura'}
                <input type="file" accept="application/pdf,image/*" className="sr-only" onChange={(e) => factura(p.numero, e.currentTarget.files?.[0])} />
              </label>
              <input defaultValue={p.notaInterna || ''} placeholder="Nota interna" onBlur={(e) => e.target.value !== (p.notaInterna || '') && cambiar(p.numero, { nota: e.target.value })} className={campo} aria-label={`Nota del pedido ${p.numero}`} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
