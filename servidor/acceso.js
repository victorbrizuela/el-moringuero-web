/**
 * Acceso del comprador a Mis pedidos, sin contraseña:
 * - con el correo: le llega un código de 6 números y entra a ver todos sus pedidos (sesión firmada, 30 días);
 * - con el enlace de cada mail: lleva una llave que abre solo ese pedido.
 *
 * Panel del vendedor: clave (PANEL_CLAVE) más un código que llega al correo de pedidos; después, sesión de 12 horas.
 *
 * Las firmas usan una clave derivada de SUPABASE_SECRET_KEY, así no hace falta otra variable.
 * Los códigos se guardan con hash, vencen a los 15 minutos y admiten 5 intentos.
 */
import { createHash, createHmac, randomInt, timingSafeEqual } from 'node:crypto'

const DIAS_SESION = 30
const MINUTOS_CODIGO = 15
const INTENTOS = 5
const CODIGOS_POR_HORA = 5

const b64 = (s) => Buffer.from(s).toString('base64url')
const clave = () => createHash('sha256').update(`mis-pedidos:${process.env.SUPABASE_SECRET_KEY || ''}`).digest()
const firmar = (texto) => createHmac('sha256', clave()).update(texto).digest('base64url')
function iguales(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b))
  return x.length === y.length && timingSafeEqual(x, y)
}

export const normalizarEmail = (e) => String(e || '').trim().toLowerCase()
export const emailValido = (e) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(e)

/** Llave del enlace de un pedido: abre ese pedido y ningún otro. */
export const llavePedido = (numero) => firmar(`pedido:${numero}`).slice(0, 24)
export const llaveValida = (numero, llave) => Boolean(numero && llave) && iguales(llavePedido(numero), llave)

/** Sesión firmada con el correo y el vencimiento. */
export function crearSesion(email) {
  const datos = b64(JSON.stringify({ e: email, x: Date.now() + DIAS_SESION * 864e5 }))
  return `${datos}.${firmar(`sesion:${datos}`)}`
}
export function leerSesion(token) {
  const [datos, firma] = String(token || '').split('.')
  if (!datos || !firma || !iguales(firmar(`sesion:${datos}`), firma)) return null
  try {
    const { e, x } = JSON.parse(Buffer.from(datos, 'base64url').toString())
    return x > Date.now() && emailValido(e) ? e : null
  } catch {
    return null
  }
}

const hashCodigo = (email, codigo) => firmar(`codigo:${email}:${codigo}`)

/** Genera y guarda un código. Devuelve el código, o null si ese correo ya pidió demasiados en la última hora. */
export async function nuevoCodigo(db, email) {
  const desde = new Date(Date.now() - 3600e3).toISOString()
  const { count } = await db.from('codigos_acceso').select('id', { count: 'exact', head: true }).eq('email', email).gte('creado', desde)
  if ((count ?? 0) >= CODIGOS_POR_HORA) return null
  const codigo = String(randomInt(0, 1e6)).padStart(6, '0')
  const { error } = await db.from('codigos_acceso').insert({ email, codigo_hash: hashCodigo(email, codigo), vence: new Date(Date.now() + MINUTOS_CODIGO * 60e3).toISOString() })
  return error ? null : codigo
}

/** Revisa el último código vigente del correo. Cada intento cuenta; al acertar queda usado. */
export async function revisarCodigo(db, email, codigo) {
  if (!/^\d{6}$/.test(String(codigo || ''))) return false
  const { data } = await db.from('codigos_acceso').select('id, codigo_hash, intentos').eq('email', email).eq('usado', false).gt('vence', new Date().toISOString()).order('creado', { ascending: false }).limit(1).maybeSingle()
  if (!data || data.intentos >= INTENTOS) return false
  const ok = iguales(data.codigo_hash, hashCodigo(email, codigo))
  await db.from('codigos_acceso').update(ok ? { usado: true, intentos: data.intentos + 1 } : { intentos: data.intentos + 1 }).eq('id', data.id)
  return ok
}

/**
 * Sesión del panel. Se firma también con PANEL_CLAVE: si se cambia la clave, se cierran todas las sesiones.
 * No sirve como sesión de Mis pedidos ni al revés (firma distinta).
 */
const HORAS_PANEL = 12
export const CODIGO_PANEL = 'panel'
const firmarPanel = (texto) => createHmac('sha256', createHash('sha256').update(`panel:${process.env.SUPABASE_SECRET_KEY || ''}:${process.env.PANEL_CLAVE || ''}`).digest()).update(texto).digest('base64url')
export function crearSesionPanel() {
  const datos = b64(JSON.stringify({ p: 1, x: Date.now() + HORAS_PANEL * 3600e3 }))
  return `${datos}.${firmarPanel(`panel:${datos}`)}`
}
export function sesionPanelValida(token) {
  const [datos, firma] = String(token || '').split('.')
  if (!datos || !firma || !(process.env.PANEL_CLAVE || '') || !iguales(firmarPanel(`panel:${datos}`), firma)) return false
  try {
    const { p, x } = JSON.parse(Buffer.from(datos, 'base64url').toString())
    return p === 1 && x > Date.now()
  } catch {
    return false
  }
}
