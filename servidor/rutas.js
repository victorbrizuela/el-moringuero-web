/** Todas las rutas del servidor, en un solo lugar. Las usan api/ (Vercel) y functions/ (Cloudflare Pages). */
import cotizarEnvio from './rutas/cotizar-envio.js'
import crearPago from './rutas/crear-pago.js'
import crearPedido from './rutas/crear-pedido.js'
import datosTransferencia from './rutas/datos-transferencia.js'
import estado from './rutas/estado.js'
import miPedido from './rutas/mi-pedido.js'
import mpAviso from './rutas/mp-aviso.js'
import panel from './rutas/panel.js'

export const rutas = {
  '/api/cotizar-envio': cotizarEnvio,
  '/api/crear-pago': crearPago,
  '/api/crear-pedido': crearPedido,
  '/api/datos-transferencia': datosTransferencia,
  '/api/estado': estado,
  '/api/mi-pedido': miPedido,
  '/api/mp-aviso': mpAviso,
  '/api/panel': panel,
}
