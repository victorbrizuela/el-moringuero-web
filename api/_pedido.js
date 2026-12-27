/**
 * Arma un pedido a partir de lo que manda el navegador, con los precios del servidor.
 * Lo usan crear-pago.js (Mercado Pago) y crear-pedido.js (transferencia).
 *
 * Nada de lo que escribe el comprador se guarda en el sitio ni se escribe en los registros:
 * viaja a Mercado Pago (que lo guarda con el pago) y, si está configurado, al correo de pedidos.
 */
import { readFileSync } from 'node:fs'

const catalogo = JSON.parse(readFileSync(new URL('./_precios.json', import.meta.url), 'utf8'))

const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const PROVINCIAS_CP = /^[A-Za-z]?\d{4}[A-Za-z]{0,3}$/
// Códigos de provincia que usa MiCorreo (los mismos de la norma ISO 3166-2:AR).
export const PROVINCIAS = JSON.parse(readFileSync(new URL('./_provincias.json', import.meta.url), 'utf8'))

export function numeroDePedido() {
  const fecha = new Date().toISOString().slice(2, 10).replace(/-/g, '')
  const azar = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `EM-${fecha}-${azar}`
}

/** Devuelve { pedido } o { error } con un mensaje para mostrar. */
export function armarPedido(body) {
  if (!body || typeof body !== 'object') return { error: 'Pedido vacío.' }
  const items = Array.isArray(body.items) ? body.items.slice(0, 30) : []
  const lineas = []
  for (const it of items) {
    const prod = catalogo.productos[it?.slug]
    const cantidad = Number.parseInt(it?.cantidad, 10)
    if (!prod || !(cantidad >= 1 && cantidad <= 20)) return { error: 'Hay un producto que ya no está a la venta. Revisá tu pedido.' }
    lineas.push({ slug: it.slug, nombre: prod.nombre, precio: prod.precio, cantidad, envases: prod.envases || 1 })
  }
  if (!lineas.length) return { error: 'Tu pedido está vacío.' }

  const c = body.comprador || {}
  const comprador = { nombre: texto(c.nombre, 80), email: texto(c.email, 120).toLowerCase(), telefono: texto(c.telefono, 30), documento: texto(c.documento, 20).replace(/\D/g, '') }
  if (comprador.nombre.length < 3) return { error: 'Falta tu nombre y apellido.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(comprador.email)) return { error: 'Revisá tu correo.' }
  if (comprador.telefono.replace(/\D/g, '').length < 8) return { error: 'Revisá tu teléfono.' }
  if (!/^\d{7,11}$/.test(comprador.documento)) return { error: 'Revisá tu DNI o CUIT: van de 7 a 11 números.' }

  const e = body.entrega || {}
  const entrega = e.tipo === 'retiro'
    ? { tipo: 'retiro' }
    : {
        tipo: 'envio',
        calle: texto(e.calle, 80),
        numero: texto(e.numero, 10),
        piso: texto(e.piso, 6),
        depto: texto(e.depto, 6),
        ciudad: texto(e.ciudad, 60),
        provincia: texto(e.provincia, 1).toUpperCase(),
        cp: texto(e.cp, 8).toUpperCase(),
      }
  if (entrega.tipo === 'envio') {
    if (!entrega.calle || !entrega.numero || !entrega.ciudad || !PROVINCIAS[entrega.provincia] || !PROVINCIAS_CP.test(entrega.cp)) {
      return { error: 'Completá la dirección de envío.' }
    }
    const extra = [entrega.piso && `piso ${entrega.piso}`, entrega.depto && `depto ${entrega.depto}`].filter(Boolean).join(' ')
    entrega.direccion = `${entrega.calle} ${entrega.numero}${extra ? `, ${extra}` : ''}`
    entrega.provinciaNombre = PROVINCIAS[entrega.provincia]
  }

  const pago = body.pago === 'transferencia' ? 'transferencia' : 'mercadopago'
  const subtotal = lineas.reduce((n, l) => n + l.precio * l.cantidad, 0)
  const descuento = pago === 'transferencia' ? Math.round(subtotal * catalogo.descuentoTransferencia) : 0
  const envio = entrega.tipo === 'envio' ? Number.parseInt(process.env.ENVIO_PRECIO || '', 10) || 0 : 0
  return {
    pedido: { numero: numeroDePedido(), lineas, comprador, entrega, pago, subtotal, descuento, envio, total: subtotal - descuento + envio },
  }
}

export function sinCache(res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Robots-Tag', 'noindex')
}
