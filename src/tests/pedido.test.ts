import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
// @ts-expect-error: función de Vercel en JavaScript
import { armarPedido } from '../../api/_pedido.js'
import { catalog, isPurchasable } from '@/lib/catalog'

const comprador = { nombre: 'Ana Pérez', email: 'ana@example.com', telefono: '3764 123456' }
const entrega = { tipo: 'envio', direccion: 'Calle 1 234', ciudad: 'Posadas', provincia: 'Misiones', cp: '3300' }

describe('pedido del lado del servidor', () => {
  it('los precios de api/_precios.json están al día con el catálogo', () => {
    const precios = JSON.parse(readFileSync('api/_precios.json', 'utf8')).productos
    const aLaVenta = Object.fromEntries(catalog.filter(isPurchasable).map((p) => [p.slug, { nombre: p.name, precio: p.price }]))
    expect(precios).toEqual(aLaVenta)
  })

  it('cobra el precio del servidor aunque el navegador mande otro', () => {
    const slug = catalog.find(isPurchasable)!.slug
    const { pedido } = armarPedido({ items: [{ slug, cantidad: 2, precio: 1 }], comprador, entrega, pago: 'mercadopago' })
    expect(pedido.subtotal).toBe(catalog.find((p) => p.slug === slug)!.price! * 2)
  })

  it('aplica el descuento por transferencia', () => {
    const p = catalog.find(isPurchasable)!
    const { pedido } = armarPedido({ items: [{ slug: p.slug, cantidad: 1 }], comprador, entrega: { tipo: 'retiro' }, pago: 'transferencia' })
    expect(pedido.total).toBe(p.price! - Math.round(p.price! * 0.05))
  })

  it('rechaza productos sin precio, cantidades raras y datos incompletos', () => {
    const sinPrecio = catalog.find((p) => !isPurchasable(p))!.slug
    expect(armarPedido({ items: [{ slug: sinPrecio, cantidad: 1 }], comprador, entrega }).error).toBeTruthy()
    expect(armarPedido({ items: [{ slug: catalog.find(isPurchasable)!.slug, cantidad: 500 }], comprador, entrega }).error).toBeTruthy()
    expect(armarPedido({ items: [{ slug: catalog.find(isPurchasable)!.slug, cantidad: 1 }], comprador: { ...comprador, email: 'x' }, entrega }).error).toBeTruthy()
    expect(armarPedido({ items: [{ slug: catalog.find(isPurchasable)!.slug, cantidad: 1 }], comprador, entrega: { tipo: 'envio' } }).error).toBeTruthy()
  })
})
