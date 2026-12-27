/**
 * Avisa por correo que entró un pedido. Usa Brevo, solo si están cargadas las variables
 * BREVO_API_KEY, PEDIDOS_EMAIL (adonde llega el aviso) y PEDIDOS_REMITENTE (correo verificado en Brevo).
 * Si no están, no hace nada: el pedido igual queda en Mercado Pago o llega por WhatsApp.
 */
const pesos = (n) => `$ ${Math.round(n).toLocaleString('es-AR')}`

export function resumen(p) {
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
    entrega,
  ].filter((x) => x !== null).join('\n')
}

/** Correo a la casilla de pedidos y, si se pasa `para`, al comprador. */
export async function avisar(asunto, cuerpo, para) {
  const { BREVO_API_KEY, PEDIDOS_EMAIL, PEDIDOS_REMITENTE } = process.env
  if (!BREVO_API_KEY || !PEDIDOS_EMAIL || !PEDIDOS_REMITENTE) return false
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ sender: { email: PEDIDOS_REMITENTE, name: 'El Moringuero' }, to: [{ email: para || PEDIDOS_EMAIL }], subject: asunto, textContent: cuerpo, ...(para ? { replyTo: { email: PEDIDOS_EMAIL } } : {}) }),
  }).catch(() => null)
  return Boolean(r && r.ok)
}
