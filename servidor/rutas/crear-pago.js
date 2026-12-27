/**
 * Crea el pago en Mercado Pago (Checkout Pro) y devuelve el link para pagar.
 * El comprador paga en el sitio de Mercado Pago: los datos de la tarjeta nunca pasan por acá.
 *
 * Variables del hosting:
 *   MP_ACCESS_TOKEN   Access Token de la cuenta de Mercado Pago (Tus integraciones > Credenciales)
 *   SITE_URL          dirección del sitio, por ejemplo https://elmoringuero.com.ar
 *   ENVIO_PRECIO      opcional, precio fijo del envío a domicilio en pesos
 *
 * GET  → { disponible }
 * POST { items: [{ slug, cantidad }], comprador, entrega } → { url, numero }
 */
import { armarPedido } from '../pedido.js'
import { sumarEnvio } from '../micorreo.js'
import { guardar, nuevoNumero } from '../pedidos.js'
import { cuerpoJson, json, noPermitido, sitio } from '../respuesta.js'
import { llavePedido } from '../acceso.js'

export default async function crearPago(request) {
  if (request.method === 'GET') return json({ disponible: Boolean(process.env.MP_ACCESS_TOKEN) })
  if (request.method !== 'POST') return noPermitido()
  const token = process.env.MP_ACCESS_TOKEN
  if (!token) return json({ error: 'El pago con Mercado Pago todavía no está habilitado. Podés pagar por transferencia.' }, 503)
  const { pedido, error } = armarPedido({ ...(await cuerpoJson(request)), pago: 'mercadopago' })
  if (error) return json({ error }, 400)
  pedido.numero = (await nuevoNumero()) || pedido.numero
  await sumarEnvio(pedido)
  const raiz = sitio(request)
  const volver = (estado) => `${raiz}/pedido?estado=${estado}&numero=${pedido.numero}&llave=${llavePedido(pedido.numero)}`
  const items = pedido.lineas.map((l) => ({ id: l.slug, title: l.nombre, quantity: l.cantidad, unit_price: l.precio, currency_id: 'ARS' }))
  if (pedido.envio) items.push({ id: 'envio', title: 'Envío a domicilio', quantity: 1, unit_price: pedido.envio, currency_id: 'ARS' })
  const preferencia = {
    items,
    payer: { name: pedido.comprador.nombre, email: pedido.comprador.email, phone: { number: pedido.comprador.telefono } },
    back_urls: { success: volver('aprobado'), pending: volver('pendiente'), failure: volver('rechazado') },
    auto_return: 'approved',
    external_reference: pedido.numero,
    notification_url: `${raiz}/api/mp-aviso`,
    statement_descriptor: 'EL MORINGUERO',
    metadata: { pedido },
  }
  const r = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'X-Idempotency-Key': pedido.numero },
    body: JSON.stringify(preferencia),
  }).catch(() => null)
  if (!r || !r.ok) return json({ error: 'No pudimos conectar con Mercado Pago. Probá de nuevo en unos minutos.' }, 502)
  const data = await r.json()
  await guardar(pedido, { estado: 'esperando-pago' })
  return json({ url: data.init_point, numero: pedido.numero, llave: llavePedido(pedido.numero) })
}
