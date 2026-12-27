/**
 * Aviso de Mercado Pago cuando cambia un pago (notification_url de la preferencia).
 * Se consulta el pago a Mercado Pago con el token, así no se cree en lo que llega sin verificar,
 * y si está aprobado se avisa por correo con el detalle del pedido.
 * Variables: MP_ACCESS_TOKEN y, para el correo, las de _aviso.js.
 */
import { avisar, resumen } from './_aviso.js'
import { importarEnvio } from './_micorreo.js'
import { guardar, leer } from './_pedidos.js'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const token = process.env.MP_ACCESS_TOKEN
  const tipo = req.query?.type || req.query?.topic || req.body?.type
  const id = req.query?.['data.id'] || req.body?.data?.id || req.query?.id
  if (!token || tipo !== 'payment' || !/^\d+$/.test(String(id || ''))) {
    res.status(200).end()
    return
  }
  const r = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, { headers: { Authorization: `Bearer ${token}` } }).catch(() => null)
  if (r && r.ok) {
    const pago = await r.json()
    const pedido = pago.metadata?.pedido
    if (pago.status === 'approved' && pedido) {
      // Si el pedido ya figura pagado, Mercado Pago está repitiendo el aviso: no se manda otro correo.
      const guardado = await leer(pedido.numero)
      if (guardado && guardado.estado !== 'esperando-pago') {
        res.status(200).end()
        return
      }
      // La copia guardada es exacta; la de Mercado Pago puede traer las claves cambiadas.
      const base = guardado || pedido
      await guardar(base, { estado: 'pagado', pagoId: String(pago.id) })
      const enMiCorreo = await importarEnvio(base)
      await avisar(`Pedido ${base.numero} pagado con Mercado Pago`, `${resumen(base)}\n\nPago ${pago.id} aprobado.${enMiCorreo ? '\nEnvío cargado en MiCorreo, listo para imprimir la etiqueta.' : ''}`)
      await avisar(`Recibimos tu pago: pedido ${base.numero}`, `Hola ${String(base.comprador?.nombre || '').split(' ')[0]}, recibimos el pago de tu pedido ${base.numero}. Te escribimos para coordinar la entrega.\n\n${resumen(base, false)}`, base.comprador?.email)
    }
  }
  res.status(200).end()
}
