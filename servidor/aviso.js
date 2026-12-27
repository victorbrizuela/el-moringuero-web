/**
 * Envío de mails con Brevo, solo si están cargadas las variables
 * BREVO_API_KEY, PEDIDOS_EMAIL (adonde llega el aviso) y PEDIDOS_REMITENTE (correo verificado en Brevo).
 * Si no están, no hace nada: el pedido igual queda guardado y en Mercado Pago.
 * Los mails se arman en correos.js.
 */
const pesos = (n) => `$ ${Math.round(n).toLocaleString('es-AR')}`

/** Enlace de WhatsApp al comprador, con su teléfono en formato internacional (Argentina por defecto). */
export function whatsappComprador(telefono) {
  let d = String(telefono || '').replace(/\D/g, '')
  if (!d) return ''
  if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('0')) d = d.slice(1)
  if (!d.startsWith('54')) d = '549' + d
  return `https://wa.me/${d}`
}

export function resumen(p, paraVendedor = true) {
  const items = p.lineas.map((l) => `${l.cantidad} x ${l.nombre} (${pesos(l.precio)})`).join('\n')
  const entrega = p.entrega.tipo === 'retiro' ? 'Retira en Posadas' : `Envío a ${p.entrega.direccion}, ${p.entrega.ciudad}, ${p.entrega.provinciaNombre || p.entrega.provincia} (${p.entrega.cp})`
  return [
    `Pedido ${p.numero}`,
    '',
    items,
    '',
    `Subtotal ${pesos(p.subtotal)}`,
    p.descuento ? `Descuento transferencia ${pesos(p.descuento)}` : null,
    p.envio ? `Envío ${pesos(p.envio)}` : null,
    `Total ${pesos(p.total)}`,
    `Pago: ${p.pago === 'transferencia' ? 'transferencia' : 'Mercado Pago'}`,
    '',
    `${p.comprador.nombre} · ${p.comprador.email} · ${p.comprador.telefono}`,
    p.comprador.documento && `DNI/CUIT ${p.comprador.documento}`,
    paraVendedor && whatsappComprador(p.comprador.telefono) && `WhatsApp: ${whatsappComprador(p.comprador.telefono)}`,
    entrega,
  ].filter((x) => x !== null && x !== '' && x !== false).join('\n')
}

/**
 * Manda un mail armado en correos.js ({ asunto, html, texto }) a la casilla de pedidos o, si se pasa `para`, al comprador.
 * Las respuestas del comprador llegan a la casilla de pedidos.
 */
export async function enviar(mail, para) {
  const { BREVO_API_KEY, PEDIDOS_EMAIL, PEDIDOS_REMITENTE } = process.env
  if (!BREVO_API_KEY || !PEDIDOS_EMAIL || !PEDIDOS_REMITENTE) return false
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({
      sender: { email: PEDIDOS_REMITENTE, name: 'El Moringuero' },
      to: [{ email: para || PEDIDOS_EMAIL }],
      subject: mail.asunto,
      htmlContent: mail.html,
      textContent: mail.texto,
      ...(para ? { replyTo: { email: PEDIDOS_EMAIL } } : {}),
    }),
  }).catch(() => null)
  if (!r || !r.ok) console.error('Brevo no envió el correo', r?.status, r ? (await r.text().catch(() => '')).slice(0, 300) : 'sin respuesta')
  return Boolean(r && r.ok)
}
