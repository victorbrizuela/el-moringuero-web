/**
 * Pedidos guardados en Supabase (proyecto el-moringuero): tablas pedidos, pedido_eventos y pedido_archivos,
 * y el bucket privado "documentos" para comprobantes y facturas.
 *
 * Variables del hosting (Vercel o Cloudflare):
 *   SUPABASE_URL           https://dftwjgcxceovnesuwphf.supabase.co (no es secreta; si falta se usa esta)
 *   SUPABASE_SECRET_KEY    clave secreta del proyecto (Supabase > Project Settings > API Keys > Secret keys)
 * Sin la clave secreta nada se guarda y el sitio sigue funcionando igual (aviso por correo y pedido en Mercado Pago).
 * Las tablas tienen RLS sin políticas: el navegador no puede leerlas, solo este servidor.
 */
import { limpiarImagen } from './limpiar.js'
import { createClient } from '@supabase/supabase-js'

export const ESTADOS = {
  'esperando-transferencia': 'Esperando la transferencia',
  'comprobante-recibido': 'Comprobante recibido',
  'esperando-pago': 'Esperando el pago',
  pagado: 'Pagado',
  preparando: 'En preparación',
  enviado: 'Enviado',
  'listo-para-retirar': 'Listo para retirar',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
}

const URL_POR_DEFECTO = 'https://dftwjgcxceovnesuwphf.supabase.co'
const BUCKET = 'documentos'
let cliente = null

export const disponible = () => Boolean(process.env.SUPABASE_SECRET_KEY)
function db() {
  if (!cliente) cliente = createClient(process.env.SUPABASE_URL || URL_POR_DEFECTO, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false } })
  return cliente
}
// Número corto correlativo (desde 10001) o el formato de los primeros pedidos de prueba (EM-AAMMDD-XXXX).
const NUMERO = '(?:\\d{5,9}|EM-\\d{6}-[A-Z0-9]{4})'
export const numeroValido = (n) => new RegExp(`^${NUMERO}$`).test(String(n || ''))

/** Próximo número de pedido. Si la base no responde, null (y se usa el número con fecha). */
export async function nuevoNumero() {
  if (!disponible()) return null
  try {
    const { data, error } = await db().rpc('siguiente_numero_pedido')
    return !error && numeroValido(data) ? String(data) : null
  } catch {
    return null
  }
}

/** Todos los pedidos de un correo, del más nuevo al más viejo. */
export async function deEmail(email) {
  if (!disponible() || !email) return []
  const { data } = await db().from('pedidos').select('*').ilike('comprador->>email', email.replace(/[%_\\]/g, '\\$&')).order('creado', { ascending: false }).limit(100)
  return completar((data || []).filter((f) => String(f.comprador?.email || '').toLowerCase() === email))
}

/** Cliente de la base, para los códigos de acceso (servidor/acceso.js). */
export const base = () => db()

/** Fila de la base → objeto del sitio (mismos nombres que arma _pedido.js). */
function aPedido(f, eventos = [], archivos = []) {
  return {
    numero: f.numero,
    creado: f.creado,
    actualizado: f.actualizado,
    estado: f.estado,
    pago: f.pago,
    comprador: f.comprador,
    entrega: f.entrega,
    lineas: f.lineas,
    subtotal: f.subtotal,
    descuento: f.descuento,
    envio: f.envio,
    total: f.total,
    seguimiento: f.seguimiento,
    notaInterna: f.nota_interna,
    pagoId: f.pago_id,
    historial: eventos.map((e) => ({ estado: e.estado, fecha: e.fecha, ...(e.nota ? { nota: e.nota } : {}) })),
    comprobantes: archivos.filter((a) => a.tipo === 'comprobante').map((a) => a.ruta),
    facturas: archivos.filter((a) => a.tipo === 'factura').map((a) => a.ruta),
    archivos: archivos.map((a) => ({ ruta: a.ruta, tipo: a.tipo, nombre: '', creado: a.creado })),
  }
}

async function completar(filas) {
  if (!filas.length) return []
  const numeros = filas.map((f) => f.numero)
  const [{ data: ev }, { data: ar }] = await Promise.all([
    db().from('pedido_eventos').select('numero, estado, nota, fecha').in('numero', numeros).order('fecha'),
    db().from('pedido_archivos').select('numero, tipo, ruta, nombre, creado').in('numero', numeros).order('creado'),
  ])
  return filas.map((f) => aPedido(f, (ev || []).filter((e) => e.numero === f.numero), (ar || []).filter((a) => a.numero === f.numero)))
}

export async function leer(numero) {
  if (!disponible() || !numeroValido(numero)) return null
  try {
    const { data } = await db().from('pedidos').select('*').eq('numero', numero).maybeSingle()
    return data ? (await completar([data]))[0] : null
  } catch {
    return null
  }
}

/** Crea el pedido o le aplica cambios (estado, seguimiento, nota, pagoId). Suma el cambio de estado al historial. Nunca tira error. */
export async function guardar(pedido, cambios = {}, nota) {
  if (!disponible() || !numeroValido(pedido?.numero)) return null
  try {
    const previo = await leer(pedido.numero)
    if (!previo) {
      const { error } = await db().from('pedidos').insert({
        numero: pedido.numero,
        estado: cambios.estado || 'esperando-pago',
        pago: pedido.pago,
        comprador: pedido.comprador,
        entrega: pedido.entrega,
        lineas: pedido.lineas,
        subtotal: pedido.subtotal,
        descuento: pedido.descuento,
        envio: pedido.envio,
        total: pedido.total,
      })
      if (error) { console.error('No se pudo guardar el pedido', pedido.numero, error.message); return null }
      await db().from('pedido_eventos').insert({ numero: pedido.numero, estado: cambios.estado || 'esperando-pago', nota: nota || null })
      return leer(pedido.numero)
    }
    const fila = {}
    if (cambios.estado) fila.estado = cambios.estado
    if (typeof cambios.seguimiento === 'string') fila.seguimiento = cambios.seguimiento
    if (typeof cambios.notaInterna === 'string') fila.nota_interna = cambios.notaInterna
    if (cambios.pagoId) fila.pago_id = cambios.pagoId
    if (Object.keys(fila).length) await db().from('pedidos').update(fila).eq('numero', pedido.numero)
    if (cambios.estado && cambios.estado !== previo.estado) await db().from('pedido_eventos').insert({ numero: pedido.numero, estado: cambios.estado, nota: nota || null })
    return leer(pedido.numero)
  } catch {
    return null
  }
}

export async function listar(limite = 200) {
  if (!disponible()) return []
  const { data } = await db().from('pedidos').select('*').order('creado', { ascending: false }).limit(limite)
  return completar(data || [])
}

const TIPOS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/heic': 'heic', 'application/pdf': 'pdf' }

/** Guarda un comprobante o una factura (imagen o PDF, hasta 4 MB) con nombre neutro y sin datos ocultos, y devuelve su ruta. */
export async function guardarArchivo(numero, tipo, contentType, datos) {
  const ext = TIPOS[contentType]
  datos = datos?.length ? limpiarImagen(datos, contentType) : datos
  if (!disponible() || !numeroValido(numero) || !['comprobante', 'factura'].includes(tipo) || !ext || !datos?.length || datos.length > 4 * 1024 * 1024) return null
  const ruta = `${numero}/${tipo}-${Date.now()}.${ext}`
  const { error } = await db().storage.from(BUCKET).upload(ruta, datos, { contentType, upsert: false })
  if (error) return null
  // No se guarda el nombre original del archivo: puede tener datos personales. Se muestra como "Factura" o "Comprobante".
  await db().from('pedido_archivos').insert({ numero, tipo, ruta, nombre: null })
  return ruta
}

/** Quita un archivo del pedido (del bucket y de la lista). Devuelve true si lo quitó. */
export async function quitarArchivo(numero, ruta) {
  if (!disponible() || !numeroValido(numero) || !String(ruta).startsWith(`${numero}/`)) return false
  const { error } = await db().storage.from(BUCKET).remove([ruta])
  if (error) return false
  await db().from('pedido_archivos').delete().eq('numero', numero).eq('ruta', ruta)
  return true
}

/** Descarga un archivo. Con `numero`, solo si pertenece a ese pedido. */
export async function leerArchivo(ruta, numero) {
  if (!disponible() || !new RegExp(`^${NUMERO}/(comprobante|factura)-\\d+\\.(jpg|png|webp|heic|pdf)$`).test(String(ruta))) return null
  if (numero && !String(ruta).startsWith(`${numero}/`)) return null
  const { data, error } = await db().storage.from(BUCKET).download(ruta)
  if (error || !data) return null
  return { tipo: data.type || 'application/octet-stream', datos: new Uint8Array(await data.arrayBuffer()) }
}

/** Lo que ve el comprador en Mis pedidos: sin notas internas ni datos de pago. */
export function vistaComprador(p) {
  return {
    numero: p.numero,
    creado: p.creado,
    estado: p.estado,
    estadoTexto: ESTADOS[p.estado] || p.estado,
    lineas: p.lineas,
    subtotal: p.subtotal,
    descuento: p.descuento,
    envio: p.envio,
    total: p.total,
    pago: p.pago,
    entrega: p.entrega?.tipo === 'retiro' ? { tipo: 'retiro' } : { tipo: 'envio', direccion: p.entrega?.direccion, ciudad: p.entrega?.ciudad },
    seguimiento: p.seguimiento || '',
    comprobantes: (p.archivos || []).filter((a) => a.tipo === 'comprobante').map(({ ruta, nombre, creado }) => ({ ruta, nombre, creado })),
    facturas: (p.archivos || []).filter((a) => a.tipo === 'factura').map(({ ruta, nombre, creado }) => ({ ruta, nombre, creado })),
    historial: (p.historial || []).map((h) => ({ estado: ESTADOS[h.estado] || h.estado, fecha: h.fecha })),
  }
}
