/**
 * Estado de las conexiones, para revisar la configuración sin entrar a cada servicio.
 * GET → qué está conectado y si Brevo acepta el remitente. Solo devuelve sí o no y códigos HTTP, nunca claves ni datos.
 */
import { disponible as baseDisponible } from '../pedidos.js'
import { config as correo } from '../micorreo.js'
import { json, noPermitido } from '../respuesta.js'

async function brevo() {
  const { BREVO_API_KEY, PEDIDOS_EMAIL, PEDIDOS_REMITENTE } = process.env
  if (!BREVO_API_KEY) return { conectado: false }
  const h = { 'api-key': BREVO_API_KEY, accept: 'application/json' }
  const cuenta = await fetch('https://api.brevo.com/v3/account', { headers: h }).catch(() => null)
  const remitentes = await fetch('https://api.brevo.com/v3/senders', { headers: h }).catch(() => null)
  let remitenteActivo = null
  if (remitentes?.ok) {
    const lista = (await remitentes.json()).senders || []
    const r = lista.find((s) => String(s.email).toLowerCase() === String(PEDIDOS_REMITENTE || '').toLowerCase())
    remitenteActivo = r ? Boolean(r.active) : false
  }
  return { conectado: true, cuentaHttp: cuenta?.status ?? 0, remitenteCargado: Boolean(PEDIDOS_REMITENTE), remitenteActivo, avisosCargado: Boolean(PEDIDOS_EMAIL) }
}

export default async function estado(request) {
  if (request.method !== 'GET') return noPermitido()
  return json({
    mercadoPago: Boolean(process.env.MP_ACCESS_TOKEN),
    pedidos: baseDisponible(),
    panel: (process.env.PANEL_CLAVE || '').length >= 10,
    transferencia: Boolean(process.env.TRANSFERENCIA_ALIAS || process.env.TRANSFERENCIA_CBU),
    correoArgentino: correo().completa,
    correo: await brevo(),
  })
}
