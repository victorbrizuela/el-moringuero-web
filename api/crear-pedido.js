/**
 * Pedido con pago por transferencia: devuelve el número de pedido, el total con descuento
 * y los datos de la cuenta (de las variables TRANSFERENCIA_*), y avisa por correo si está configurado.
 *
 * POST { items, comprador, entrega, pago: "transferencia" } → { numero, total, cuenta }
 */
import { armarPedido, sinCache } from './_pedido.js'
import { avisar, resumen } from './_aviso.js'

export default async function handler(req, res) {
  sinCache(res)
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método no permitido' })
    return
  }
  const { pedido, error } = armarPedido({ ...req.body, pago: 'transferencia' })
  if (error) {
    res.status(400).json({ error })
    return
  }
  const cuenta = {
    alias: process.env.TRANSFERENCIA_ALIAS || '',
    cbu: process.env.TRANSFERENCIA_CBU || '',
    titular: process.env.TRANSFERENCIA_TITULAR || '',
    banco: process.env.TRANSFERENCIA_BANCO || '',
  }
  const avisado = await avisar(`Pedido ${pedido.numero} por transferencia`, resumen(pedido))
  res.status(200).json({ numero: pedido.numero, total: pedido.total, cuenta: cuenta.alias || cuenta.cbu ? cuenta : null, resumen: resumen(pedido), avisado })
}
