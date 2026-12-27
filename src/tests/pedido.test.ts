import { afterEach, describe, expect, it, vi } from 'vitest'
// @ts-expect-error: servidor en JavaScript
import precios from '../../servidor/precios.js'
// @ts-expect-error: servidor en JavaScript
import { armarPedido } from '../../servidor/pedido.js'
// @ts-expect-error: servidor en JavaScript
import { importarEnvio, paquete, sumarEnvio } from '../../servidor/micorreo.js'
import { catalog, isPurchasable } from '@/lib/catalog'

const comprador = { nombre: 'Ana Pérez', email: 'ana@example.com', telefono: '3764 123456', documento: '30123456' }
const entrega = { tipo: 'envio', calle: 'Calle 1', numero: '234', piso: '', depto: '', ciudad: 'Posadas', provincia: 'N', cp: '3300' }

describe('pedido del lado del servidor', () => {
  it('los precios de servidor/precios.js están al día con el catálogo', () => {
    const productos = precios.productos
    const aLaVenta = Object.fromEntries(catalog.filter(isPurchasable).map((p) => [p.slug, { nombre: p.name, precio: p.price, envases: productos[p.slug]?.envases, gramos: productos[p.slug]?.gramos, presentacion: p.presentation, foto: productos[p.slug]?.foto }]))
    expect(productos).toEqual(aLaVenta)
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
    expect(armarPedido({ items: [{ slug: catalog.find(isPurchasable)!.slug, cantidad: 1 }], comprador: { ...comprador, documento: '123' }, entrega }).error).toBeTruthy()
  })

  it('arma la dirección y valida la provincia con el código de MiCorreo', () => {
    const slug = catalog.find(isPurchasable)!.slug
    const { pedido } = armarPedido({ items: [{ slug, cantidad: 1 }], comprador, entrega: { ...entrega, piso: '2', depto: 'B' } })
    expect(pedido.entrega.direccion).toBe('Calle 1 234, piso 2 depto B')
    expect(pedido.entrega.provinciaNombre).toBe('Misiones')
    expect(armarPedido({ items: [{ slug, cantidad: 1 }], comprador, entrega: { ...entrega, provincia: 'Ñ' } }).error).toBeTruthy()
  })
})

describe('carga del envío en MiCorreo', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it('sin credenciales no llama a Correo Argentino', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const slug = catalog.find(isPurchasable)!.slug
    const { pedido } = armarPedido({ items: [{ slug, cantidad: 1 }], comprador, entrega })
    expect(await importarEnvio(pedido)).toBe(false)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('el paquete pesa los productos más el embalaje y elige la caja por peso', () => {
    // 1 pote de comprimidos: 75 g + 200 g de embalaje + 10 % de 75 g
    expect(paquete([{ slug: 'moringa-400', cantidad: 1 }])).toMatchObject({ gramos: 283, caja: 'chica' })
    // 10 kg de polvo: 11 000 g + 200 g + 1 100 g
    expect(paquete([{ slug: 'polvo-1kg', cantidad: 10 }])).toMatchObject({ gramos: 12300, caja: 'extra' })
  })

  it('con credenciales manda destinatario, dirección y peso del paquete', async () => {
    vi.stubEnv('CORREO_USUARIO', 'u')
    vi.stubEnv('CORREO_CLAVE', 'c')
    vi.stubEnv('CORREO_CUSTOMER_ID', '123')
    vi.stubEnv('CORREO_CP_ORIGEN', '3300')
    const fetch = vi.fn(async (url: string) => ({ ok: true, json: async () => (url.endsWith('/token') ? { token: 't', expires: new Date(Date.now() + 3600e3).toISOString() } : { createdAt: 'x' }) }))
    vi.stubGlobal('fetch', fetch)
    const slug = catalog.find(isPurchasable)!.slug
    const { pedido } = armarPedido({ items: [{ slug, cantidad: 3 }], comprador, entrega })
    expect(await importarEnvio(pedido)).toBe(true)
    const [url, opciones] = fetch.mock.calls.at(-1) as unknown as [string, { body: string }]
    expect(url).toMatch(/\/shipping\/import$/)
    const body = JSON.parse(opciones.body)
    expect(body.extOrderId).toBe(pedido.numero)
    expect(body.shipping.address).toMatchObject({ streetName: 'Calle 1', streetNumber: '234', provinceCode: 'N', postalCode: '3300' })
    expect(body.shipping.weight).toBe(paquete(pedido.lineas).gramos)
    expect(body.shipping.height).toBe(paquete(pedido.lineas).alto)
  })

  it('no carga nada cuando el pedido se retira en Posadas', async () => {
    const slug = catalog.find(isPurchasable)!.slug
    const { pedido } = armarPedido({ items: [{ slug, cantidad: 1 }], comprador, entrega: { tipo: 'retiro' } })
    expect(await importarEnvio(pedido)).toBe(false)
  })

  it('suma al total el envío a domicilio que cotiza MiCorreo', async () => {
    for (const [k, v] of Object.entries({ CORREO_USUARIO: 'u', CORREO_CLAVE: 'c', CORREO_CUSTOMER_ID: '1', CORREO_CP_ORIGEN: '3300'})) vi.stubEnv(k, v)
    vi.stubGlobal('fetch', vi.fn(async (url: string) => ({ ok: true, json: async () => (url.endsWith('/token') ? { token: 't' } : { rates: [{ deliveredType: 'D', price: '5999.5' }, { deliveredType: 'S', price: '4000' }] }) })))
    const slug = catalog.find(isPurchasable)!.slug
    const { pedido } = armarPedido({ items: [{ slug, cantidad: 1 }], comprador, entrega })
    await sumarEnvio(pedido)
    expect(pedido.envio).toBe(6000)
    expect(pedido.total).toBe(pedido.subtotal + 6000)
  })
})
