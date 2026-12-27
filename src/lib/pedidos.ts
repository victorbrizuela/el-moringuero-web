/** Mis pedidos (comprador) y panel (vendedor), contra las funciones api/mi-pedido.js y api/panel.js. */

export interface Linea { slug: string; nombre: string; precio: number; cantidad: number }
export interface PedidoComprador {
  numero: string
  creado: string
  estado: string
  estadoTexto: string
  lineas: Linea[]
  subtotal: number
  descuento: number
  envio: number
  total: number
  pago: 'mercadopago' | 'transferencia'
  entrega: { tipo: 'retiro' } | { tipo: 'envio'; direccion?: string; ciudad?: string }
  seguimiento: string
  comprobantes: number
  facturas: string[]
  historial: { estado: string; fecha: string }[]
}
export interface PedidoPanel extends Omit<PedidoComprador, 'estadoTexto' | 'comprobantes' | 'facturas' | 'historial' | 'entrega'> {
  comprador: { nombre: string; email: string; telefono: string; documento?: string }
  entrega: { tipo: 'retiro' } | { tipo: 'envio'; direccion: string; ciudad: string; provinciaNombre?: string; provincia: string; cp: string }
  comprobantes?: string[]
  facturas?: string[]
  historial?: { estado: string; fecha: string }[]
  notaInterna?: string
  pagoId?: string
}

async function json<T>(r: Response): Promise<T> {
  const data = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error((data as { error?: string }).error || 'No pudimos conectar. Probá de nuevo.')
  return data as T
}

export const seguimientoDisponible = () =>
  fetch('/api/mi-pedido', { cache: 'no-store' }).then((r) => r.json()).then((d) => Boolean(d.disponible)).catch(() => false)

export const buscarPedido = (numero: string, email: string) =>
  fetch('/api/mi-pedido', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ numero, email }) }).then((r) => json<PedidoComprador>(r))

export const subirComprobante = (numero: string, email: string, archivo: File) =>
  fetch('/api/mi-pedido', { method: 'PUT', headers: { 'Content-Type': archivo.type, 'x-numero': numero, 'x-email': email }, body: archivo }).then((r) => json<PedidoComprador>(r))

export const descargarFactura = (numero: string, email: string, archivo: string) =>
  fetch('/api/mi-pedido', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ numero, email, archivo }) })

export const subirFactura = (clave: string, numero: string, archivo: File) =>
  fetch('/api/panel', { method: 'PUT', headers: { 'Content-Type': archivo.type, 'x-clave': clave, 'x-numero': numero, 'x-nombre': encodeURIComponent(archivo.name) }, body: archivo })

export const panel = (clave: string, datos: Record<string, string> = {}) =>
  fetch('/api/panel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clave, ...datos }) })

export const fecha = (iso: string) => new Date(iso).toLocaleString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
