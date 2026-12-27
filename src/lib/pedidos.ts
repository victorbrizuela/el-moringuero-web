/** Mis pedidos (comprador) y panel (vendedor), contra las funciones api/mi-pedido.js y api/panel.js. */

export interface Linea { slug: string; nombre: string; precio: number; cantidad: number }
/** Comprobante o factura guardado en el pedido. */
export interface Archivo { ruta: string; nombre: string; creado: string; tipo?: 'comprobante' | 'factura' }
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
  comprobantes: Archivo[]
  facturas: Archivo[]
  historial: { estado: string; fecha: string }[]
}
export interface PedidoPanel extends Omit<PedidoComprador, 'estadoTexto' | 'comprobantes' | 'facturas' | 'historial' | 'entrega'> {
  comprador: { nombre: string; email: string; telefono: string; documento?: string }
  entrega: { tipo: 'retiro' } | { tipo: 'envio'; direccion: string; ciudad: string; provinciaNombre?: string; provincia: string; cp: string }
  archivos?: Archivo[]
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
  fetch('/api/mi-pedido', { method: 'PUT', headers: { 'Content-Type': archivo.type, 'x-numero': numero, 'x-email': email, 'x-nombre': encodeURIComponent(archivo.name) }, body: archivo }).then((r) => json<PedidoComprador>(r))

export const descargarArchivo = (numero: string, email: string, archivo: string) =>
  fetch('/api/mi-pedido', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ numero, email, archivo }) })

export const subirFactura = (clave: string, numero: string, archivo: File) =>
  fetch('/api/panel', { method: 'PUT', headers: { 'Content-Type': archivo.type, 'x-clave': clave, 'x-numero': numero, 'x-nombre': encodeURIComponent(archivo.name) }, body: archivo })

export const panel = (clave: string, datos: Record<string, string> = {}) =>
  fetch('/api/panel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clave, ...datos }) })

/**
 * Abre un archivo del pedido en una pestaña nueva. La pestaña se abre en el mismo clic
 * (si no, el navegador la bloquea) y el archivo se carga ahí cuando llega.
 */
export async function abrirArchivo(pedir: () => Promise<Response>): Promise<boolean> {
  const ventana = window.open('', '_blank')
  const r = await pedir().catch(() => null)
  if (!r || !r.ok) { ventana?.close(); return false }
  const url = URL.createObjectURL(await r.blob())
  if (ventana) { ventana.opener = null; ventana.location.href = url } else window.location.assign(url)
  return true
}

/** Nombre corto para mostrar: el nombre original del archivo o, si no lo hay, el tipo. */
export const nombreArchivo = (a: Archivo, tipo: string) => a.nombre || tipo

export const fecha = (iso: string) => new Date(iso).toLocaleString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

/** Pedidos hechos desde este dispositivo, para entrar a Mis pedidos con un toque. Queda solo en el navegador del cliente. */
export interface PedidoRecordado { numero: string; email: string; fecha: string }
const RECORDADOS = 'el-moringuero:mis-pedidos'

export function pedidosRecordados(): PedidoRecordado[] {
  try { return JSON.parse(localStorage.getItem(RECORDADOS) ?? '[]') } catch { return [] }
}

export function recordarPedido(numero: string, email: string) {
  const otros = pedidosRecordados().filter((p) => p.numero !== numero)
  localStorage.setItem(RECORDADOS, JSON.stringify([{ numero, email, fecha: new Date().toISOString() }, ...otros].slice(0, 10)))
}
