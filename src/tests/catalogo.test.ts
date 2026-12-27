import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { products } from '@/data/products'
import { ingredients } from '@/data/ingredients'
import { needs, lines, formats } from '@/data/taxonomy'
import { catalog, featuredProducts, getProduct, lineOf, relatedProducts } from '@/lib/catalog'
import { priceWith } from '@/lib/payment'
import { packageUnits } from '@/lib/shipping'
import { orderMessage } from '@/lib/whatsapp'

const publico = (ruta: string) => join(__dirname, '../../public', ruta)

describe('catálogo', () => {
  it('cada producto tiene un slug único', () => {
    const slugs = products.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('los productos relacionados existen', () => {
    for (const p of products) for (const r of p.related) expect(catalog.some((x) => x.slug === r), `${p.slug} -> ${r}`).toBe(true)
  })

  it('los ingredientes, objetivos y formatos de cada producto existen', () => {
    for (const p of products) {
      for (const i of p.ingredients) expect(ingredients[i], `${p.slug}: ingrediente ${i}`).toBeDefined()
      for (const n of p.needs) expect(needs.some((x) => x.id === n), `${p.slug}: objetivo ${n}`).toBe(true)
      expect(formats.some((f) => f.id === p.format), `${p.slug}: formato ${p.format}`).toBe(true)
    }
  })

  it('las fotos de productos e ingredientes existen en public/', () => {
    for (const p of products) for (const img of p.images) expect(existsSync(publico(img)), img).toBe(true)
    for (const i of Object.values(ingredients)) if (i.image) expect(existsSync(publico(i.image)), i.image).toBe(true)
    for (const l of lines) expect(existsSync(publico(l.image)), l.image).toBe(true)
  })

  it('los destacados se pueden comprar', () => {
    for (const p of featuredProducts(10)) expect(p.availability).toBe('available')
  })

  it('reishi y melena van en la línea de hongos', () => {
    expect(lineOf(catalog.find((p) => p.slug === 'reishi')!)).toBe('hongos')
    expect(lineOf(catalog.find((p) => p.slug === 'moringa-400')!)).toBe('moringa')
  })

  it('relatedProducts devuelve productos reales', () => {
    expect(relatedProducts(catalog[0]).every(Boolean)).toBe(true)
  })
})

describe('pedido', () => {
  const moringa = catalog.find((p) => p.slug === 'moringa-400')!
  const pack = catalog.find((p) => p.slug === 'pack-3-meses')!

  it('la transferencia descuenta 5 % y redondea al peso', () => {
    expect(priceWith(24990, 'transferencia')).toBe(23741)
    expect(priceWith(24990, 'mercadopago')).toBe(24990)
  })

  it('cuenta los potes de cada presentación para el envío', () => {
    expect(packageUnits([{ product: moringa, quantity: 1 }])).toBe(1)
    expect(packageUnits([{ product: getProduct('moringa-400-x2')!, quantity: 1 }])).toBe(2)
    expect(packageUnits([{ product: pack, quantity: 2 }])).toBe(6)
  })

  it('el mensaje de WhatsApp lleva los productos y el total, sin huecos', () => {
    const msg = orderMessage([{ product: moringa, quantity: 2 }], 49980, 'transferencia', 47481, 'Envío a domicilio')
    expect(msg).toContain('2 x Moringa 400 mg')
    expect(msg).toContain('Envío a domicilio')
    expect(msg).not.toMatch(/undefined|null|NaN/)
  })
})

describe('reglas de redacción de la marca', () => {
  const archivos: string[] = []
  const recorrer = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const ruta = join(dir, f)
      if (statSync(ruta).isDirectory()) recorrer(ruta)
      else if (/\.(ts|tsx)$/.test(f) && !f.endsWith('.test.ts')) archivos.push(ruta)
    }
  }
  recorrer(join(__dirname, '..'))
  const textos = archivos.map((f) => [f, readFileSync(f, 'utf8')] as const)

  it('revisa todos los archivos del sitio', () => {
    expect(archivos.length).toBeGreaterThan(30)
  })

  it('no dice "Sin TACC" en ningún lado', () => {
    for (const [f, t] of textos) expect(/sin\s+tacc/i.test(t), f).toBe(false)
  })

  it('no usa guiones largos en los textos', () => {
    for (const [f, t] of textos) expect(/[—–]/.test(t), f).toBe(false)
  })

  it('no promete curar', () => {
    for (const [f, t] of textos) expect(/\bcura(?:r|n)?\b|\bpreviene\b/i.test(t.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '')), f).toBe(false)
  })

  it('no hace bandera del RNPA', () => {
    for (const [f, t] of textos) expect(/RNPA/.test(t.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '')), f).toBe(false)
  })
})
