/**
 * Pedidos guardados en un almacén privado de Vercel Blob (Storage > Blob, acceso Private, conectado al proyecto).
 * Con el almacén conectado Vercel carga BLOB_STORE_ID (y el token OIDC) solo; sin almacén, nada se guarda
 * y el sitio sigue funcionando igual (aviso por correo y pedido en Mercado Pago).
 *
 * Cada pedido es pedidos/<numero>.json. Los comprobantes van en comprobantes/<numero>/<fecha>.<ext>.
 */
import { get, list, put } from '@vercel/blob'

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

export const disponible = () => Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN)
const ruta = (numero) => `pedidos/${numero}.json`
const numeroValido = (n) => /^EM-\d{6}-[A-Z0-9]{4}$/.test(String(n || ''))

async function leerJson(pathname) {
  const r = await get(pathname, { access: 'private', useCache: false })
  if (!r || r.statusCode !== 200) return null
  return JSON.parse(await new Response(r.stream).text())
}

export async function leer(numero) {
  if (!disponible() || !numeroValido(numero)) return null
  try {
    return await leerJson(ruta(numero))
  } catch {
    return null
  }
}

/** Guarda el pedido; si ya existe, mezcla los cambios y suma una línea al historial. Nunca tira error. */
export async function guardar(pedido, cambios = {}, nota) {
  if (!disponible() || !numeroValido(pedido?.numero)) return null
  try {
    const previo = (await leer(pedido.numero)) || { ...pedido, creado: new Date().toISOString(), historial: [] }
    const nuevo = { ...previo, ...cambios, actualizado: new Date().toISOString() }
    if (cambios.estado && cambios.estado !== previo.estado) nuevo.historial = [...(previo.historial || []), { estado: cambios.estado, fecha: nuevo.actualizado, ...(nota ? { nota } : {}) }]
    await put(ruta(pedido.numero), JSON.stringify(nuevo), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 })
    return nuevo
  } catch {
    return null
  }
}

export async function listar(limite = 200) {
  if (!disponible()) return []
  const { blobs } = await list({ prefix: 'pedidos/', limit: 1000 })
  const recientes = blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt)).slice(0, limite)
  const pedidos = await Promise.all(recientes.map((b) => leerJson(b.pathname).catch(() => null)))
  return pedidos.filter(Boolean)
}

const TIPOS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/heic': 'heic', 'application/pdf': 'pdf' }

/** Guarda un comprobante (imagen o PDF, hasta 4 MB) y devuelve su ruta. */
export async function guardarComprobante(numero, tipo, datos) {
  const ext = TIPOS[tipo]
  if (!disponible() || !numeroValido(numero) || !ext || !datos?.length || datos.length > 4 * 1024 * 1024) return null
  const pathname = `comprobantes/${numero}/${Date.now()}.${ext}`
  await put(pathname, datos, { access: 'private', contentType: tipo, addRandomSuffix: false })
  return pathname
}

export async function leerArchivo(pathname) {
  if (!disponible() || !/^comprobantes\/EM-\d{6}-[A-Z0-9]{4}\/\d+\.(jpg|png|webp|heic|pdf)$/.test(pathname)) return null
  const r = await get(pathname, { access: 'private' })
  return r && r.statusCode === 200 ? r : null
}

/** Lo que ve el comprador en Mis pedidos: sin datos de otros ni notas internas. */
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
    comprobantes: (p.comprobantes || []).length,
    historial: (p.historial || []).map((h) => ({ estado: ESTADOS[h.estado] || h.estado, fecha: h.fecha })),
  }
}
