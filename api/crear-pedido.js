/**
 * Pedido con pago por transferencia: devuelve el número de pedido, el total con descuento
 * y los datos de la cuenta (de las variables TRANSFERENCIA_*), y avisa por correo si está configurado.
 *
 * POST { items, comprador, entrega, pago: "transferencia" } → { numero, total, cuenta }
 */
import { armarPedido, sinCache } from './_pedido.js'
import { avisar, resumen } from './_aviso.js'
import { importarEnvio, sumarEnvio } from './_micorreo.js'
import { guardar } from './_pedidos.js'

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
  await sumarEnvio(pedido)
  const cuenta = {
    alias: process.env.TRANSFERENCIA_ALIAS || '',
    cbu: process.env.TRANSFERENCIA_CBU || '',
    titular: process.env.TRANSFERENCIA_TITULAR || '',
    banco: process.env.TRANSFERENCIA_BANCO || '',
  }
  // El envío queda cargado en MiCorreo; la etiqueta se imprime una vez acreditada la transferencia.
  await guardar(pedido, { estado: 'esperando-transferencia' })
  const enMiCorreo = await importarEnvio(pedido)
  const avisado = await avisar(`Pedido ${pedido.numero} por transferencia`, `${resumen(pedido)}${enMiCorreo ? '\n\nEnvío cargado en MiCorreo. Imprimí la etiqueta cuando se acredite la transferencia.' : ''}`)
  const pesos = (n) => `$ ${Math.round(n).toLocaleString('es-AR')}`
  const datosCuenta = [cuenta.alias && `Alias: ${cuenta.alias}`, cuenta.cbu && `CBU: ${cuenta.cbu}`, cuenta.titular && `Titular: ${cuenta.titular}`, cuenta.banco && `Banco: ${cuenta.banco}`].filter(Boolean).join('\n')
  await avisar(
    `Tu pedido ${pedido.numero} en El Moringuero`,
    [
      `Hola ${pedido.comprador.nombre.split(' ')[0]}, recibimos tu pedido ${pedido.numero}.`,
      '',
      `Total a transferir: ${pesos(pedido.total)}`,
      datosCuenta || 'Te escribimos con los datos de la cuenta.',
      '',
      'Cuando hagas la transferencia, subí el comprobante en Mis pedidos o respondé este correo.',
      '',
      resumen(pedido, false),
    ].join('\n'),
    pedido.comprador.email,
  )
  res.status(200).json({ numero: pedido.numero, total: pedido.total, cuenta: cuenta.alias || cuenta.cbu ? cuenta : null, resumen: resumen(pedido, false), avisado })
}
