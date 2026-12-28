import { limpiarArchivo } from './limpiar'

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

/** Cómo entra el comprador a un pedido: con la llave del enlace del mail o con su sesión. */
export interface Acceso { numero: string; llave?: string; sesion?: string }
const conSesion = (sesion?: string): Record<string, string> => (sesion ? { 'x-sesion': sesion } : {})
const postMiPedido = (datos: object, sesion?: string) =>
  fetch('/api/mi-pedido', { method: 'POST', headers: { 'Content-Type': 'application/json', ...conSesion(sesion) }, body: JSON.stringify(datos) })

export const pedirCodigo = (email: string) => postMiPedido({ accion: 'codigo', email }).then((r) => json<{ ok: true }>(r))
export const entrar = (email: string, codigo: string) =>
  postMiPedido({ accion: 'entrar', email, codigo }).then((r) => json<{ sesion: string; email: string; pedidos: PedidoComprador[] }>(r))
export const listarMisPedidos = (sesion: string) => postMiPedido({ accion: 'pedidos' }, sesion).then((r) => json<{ email: string; pedidos: PedidoComprador[] }>(r))
export const verPedido = (a: Acceso) => postMiPedido({ numero: a.numero, llave: a.llave }, a.sesion).then((r) => json<PedidoComprador>(r))
export const descargarArchivo = (a: Acceso, archivo: string) => postMiPedido({ numero: a.numero, llave: a.llave, archivo }, a.sesion)
export async function subirComprobante(a: Acceso, original: File) {
  const archivo = await limpiarArchivo(original)
  const r = await fetch('/api/mi-pedido', { method: 'PUT', headers: { 'Content-Type': archivo.type, 'x-numero': a.numero, ...(a.llave ? { 'x-llave': a.llave } : {}), ...conSesion(a.sesion) }, body: archivo })
  return json<PedidoComprador>(r)
}

/** Sesión de Mis pedidos guardada en este navegador (30 días). */
const SESION = 'el-moringuero:sesion'
export function sesionGuardada(): { sesion: string; email: string } | null {
  try { return JSON.parse(localStorage.getItem(SESION) ?? 'null') } catch { return null }
}
export const guardarSesion = (s: { sesion: string; email: string } | null) => (s ? localStorage.setItem(SESION, JSON.stringify(s)) : localStorage.removeItem(SESION))

export async function subirFactura(sesion: string, numero: string, original: File) {
  const archivo = await limpiarArchivo(original)
  return fetch('/api/panel', { method: 'PUT', headers: { 'Content-Type': archivo.type, 'x-sesion': sesion, 'x-numero': numero }, body: archivo })
}

/** Entrada al panel: con la clave sola pide el código al correo de pedidos; con clave y código devuelve la sesión. */
export const entrarPanel = (clave: string, codigo?: string) =>
  fetch('/api/panel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(codigo ? { clave, codigo } : { clave }) })

export const panel = (sesion: string, datos: Record<string, string> = {}) =>
  fetch('/api/panel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sesion, ...datos }) })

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

/** Nombre para mostrar. El original no se guarda (puede tener datos personales), así que es el tipo. */
export const nombreArchivo = (a: Archivo, tipo: string) => a.nombre || tipo

export const fecha = (iso: string) => new Date(iso).toLocaleString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
