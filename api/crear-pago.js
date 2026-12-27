/**
 * Crea el pago en Mercado Pago (Checkout Pro) y devuelve el link para pagar.
 * El comprador paga en el sitio de Mercado Pago: los datos de la tarjeta nunca pasan por acá.
 *
 * Variables en Vercel > Settings > Environment Variables:
 *   MP_ACCESS_TOKEN   Access Token de producción de la cuenta de Mercado Pago (Tus integraciones > Credenciales)
 *   SITE_URL          dirección del sitio, por ejemplo https://el-moringuero-web.vercel.app
 *   ENVIO_PRECIO      opcional, precio fijo del envío a domicilio en pesos
 *
 * POST { items: [{ slug, cantidad }], comprador, entrega, pago: "mercadopago" } → { url }
 */
import { armarPedido, sinCache } from './_pedido.js'
import { sumarEnvio } from './_micorreo.js'
import { guardar } from './_pedidos.js'

export default async function handler(req, res) {
  sinCache(res)
  if (req.method === 'GET') {
    res.status(200).json({ disponible: Boolean(process.env.MP_ACCESS_TOKEN) })
    return
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método no permitido' })
    return
  }
  const token = process.env.MP_ACCESS_TOKEN
  if (!token) {
    res.status(503).json({ error: 'El pago con Mercado Pago todavía no está habilitado. Podés pagar por transferencia.' })
    return
  }
  const { pedido, error } = armarPedido({ ...req.body, pago: 'mercadopago' })
  if (error) {
    res.status(400).json({ error })
    return
  }
  await sumarEnvio(pedido)
  const sitio = (process.env.SITE_URL || `https://${req.headers.host}`).replace(/\/$/, '')
  const volver = (estado) => `${sitio}/pedido?estado=${estado}&numero=${pedido.numero}`
  const items = pedido.lineas.map((l) => ({ id: l.slug, title: l.nombre, quantity: l.cantidad, unit_price: l.precio, currency_id: 'ARS' }))
  if (pedido.envio) items.push({ id: 'envio', title: 'Envío a domicilio', quantity: 1, unit_price: pedido.envio, currency_id: 'ARS' })
  const preferencia = {
    items,
    payer: { name: pedido.comprador.nombre, email: pedido.comprador.email, phone: { number: pedido.comprador.telefono } },
    back_urls: { success: volver('aprobado'), pending: volver('pendiente'), failure: volver('rechazado') },
    auto_return: 'approved',
    external_reference: pedido.numero,
    notification_url: `${sitio}/api/mp-aviso`,
    statement_descriptor: 'EL MORINGUERO',
    metadata: { pedido },
  }
  const r = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'X-Idempotency-Key': pedido.numero },
    body: JSON.stringify(preferencia),
  }).catch(() => null)
  if (!r || !r.ok) {
    res.status(502).json({ error: 'No pudimos conectar con Mercado Pago. Probá de nuevo en unos minutos.' })
    return
  }
  const data = await r.json()
  await guardar(pedido, { estado: 'esperando-pago' })
  res.status(200).json({ url: data.init_point, numero: pedido.numero })
}
