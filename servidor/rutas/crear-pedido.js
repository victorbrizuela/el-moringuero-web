/**
 * Pedido con pago por transferencia: devuelve el número de pedido, el total con descuento
 * y los datos de la cuenta (variables TRANSFERENCIA_*), y avisa por correo si está configurado.
 *
 * POST { items, comprador, entrega } → { numero, total, cuenta, resumen, avisado }
 */
import { armarPedido } from '../pedido.js'
import { enviar, resumen } from '../aviso.js'
import { compradorTransferencia, vendedorPedido } from '../correos.js'
import { importarEnvio, sumarEnvio } from '../micorreo.js'
import { guardar, nuevoNumero } from '../pedidos.js'
import { cuerpoJson, json, noPermitido, sitio } from '../respuesta.js'
import { llavePedido } from '../acceso.js'

export default async function crearPedido(request) {
  if (request.method !== 'POST') return noPermitido()
  const { pedido, error } = armarPedido({ ...(await cuerpoJson(request)), pago: 'transferencia' })
  if (error) return json({ error }, 400)
  pedido.numero = (await nuevoNumero()) || pedido.numero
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
  const raiz = sitio(request)
  const avisado = await enviar(vendedorPedido(pedido, raiz, { enMiCorreo }))
  await enviar(compradorTransferencia(pedido, raiz), pedido.comprador.email)
  return json({ numero: pedido.numero, llave: llavePedido(pedido.numero), retiro: pedido.entrega?.tipo === 'retiro', total: pedido.total, cuenta: cuenta.alias || cuenta.cbu ? cuenta : null, resumen: resumen(pedido, false), avisado })
}
