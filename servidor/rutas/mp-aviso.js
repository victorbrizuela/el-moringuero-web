/**
 * Aviso de Mercado Pago cuando cambia un pago (notification_url de la preferencia).
 * Se consulta el pago a Mercado Pago con el token, así no se cree en lo que llega sin verificar,
 * y si está aprobado se guarda, se carga el envío y se avisa por correo al vendedor y al comprador.
 */
import { enviar } from '../aviso.js'
import { compradorPagado, vendedorPedido } from '../correos.js'
import { importarEnvio } from '../micorreo.js'
import { guardar, leer } from '../pedidos.js'
import { cuerpoJson, sitio, vacio } from '../respuesta.js'

export default async function mpAviso(request) {
  const token = process.env.MP_ACCESS_TOKEN
  const q = new URL(request.url).searchParams
  const body = request.method === 'POST' ? await cuerpoJson(request) : {}
  const tipo = q.get('type') || q.get('topic') || body.type
  const id = q.get('data.id') || body.data?.id || q.get('id')
  if (!token || tipo !== 'payment' || !/^\d+$/.test(String(id || ''))) return vacio()
  const r = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, { headers: { Authorization: `Bearer ${token}` } }).catch(() => null)
  if (!r || !r.ok) return vacio()
  const pago = await r.json()
  const pedido = pago.metadata?.pedido
  if (pago.status !== 'approved' || !pedido) return vacio()
  // Si el pedido ya figura pagado, Mercado Pago está repitiendo el aviso: no se manda otro correo.
  const guardado = await leer(pedido.numero)
  if (guardado && guardado.estado !== 'esperando-pago') return vacio()
  // La copia guardada es exacta; la de Mercado Pago puede traer las claves cambiadas.
  const base = guardado || pedido
  await guardar(base, { estado: 'pagado', pagoId: String(pago.id) })
  const enMiCorreo = await importarEnvio(base)
  const raiz = sitio(request)
  await enviar(vendedorPedido(base, raiz, { pagado: true, enMiCorreo, pagoId: String(pago.id) }))
  await enviar(compradorPagado(base, raiz), base.comprador?.email)
  return vacio()
}
