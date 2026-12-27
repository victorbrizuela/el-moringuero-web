import { describe, expect, it } from 'vitest'
import { PDFDocument, PDFName, PDFString } from 'pdf-lib'
import { limpiarArchivo } from '@/lib/limpiar'
// @ts-expect-error módulo JS del servidor
import { limpiarImagen } from '../../servidor/limpiar.js'

const texto = (b: Uint8Array) => Buffer.from(b).toString('latin1')

describe('datos ocultos', () => {
  it('el PDF sale sin autor, programa, título, fechas ni XMP', async () => {
    const doc = await PDFDocument.create()
    doc.addPage().drawText('Factura B 0001')
    doc.setAuthor('Persona Rastreable'); doc.setTitle('Titulo secreto'); doc.setCreator('Programa X'); doc.setProducer('Productor Y')
    doc.setKeywords(['clave-oculta']); doc.setCreationDate(new Date('2020-01-01'))
    const xmp = doc.context.stream('<x:xmpmeta><dc:creator>Persona Rastreable</dc:creator></x:xmpmeta>', { Type: 'Metadata', Subtype: 'XML' })
    doc.catalog.set(PDFName.of('Metadata'), doc.context.register(xmp))
    doc.catalog.set(PDFName.of('Lang'), PDFString.of('es'))
    const original = new File([(await doc.save({ useObjectStreams: false })) as BlobPart], 'Escritorio de Persona.pdf', { type: 'application/pdf' })
    expect(texto(new Uint8Array(await original.arrayBuffer()))).toContain('Persona Rastreable')

    const limpio = await limpiarArchivo(original)
    const t = texto(new Uint8Array(await limpio.arrayBuffer()))
    for (const s of ['Persona Rastreable', 'Titulo secreto', 'Programa X', 'Productor Y', 'clave-oculta', 'D:2020', 'xmpmeta', 'pdf-lib']) expect(t).not.toContain(s)
    expect(limpio.name).toBe('documento.pdf')
    expect((await PDFDocument.load(await limpio.arrayBuffer())).getPageCount()).toBe(1)
  })

  it('la foto JPEG sale sin EXIF (GPS, cámara) ni comentarios, y la imagen queda igual', () => {
    const seg = (marca: number, cuerpo: string) => { const b = Buffer.from(cuerpo, 'latin1'); return [0xff, marca, (b.length + 2) >> 8, (b.length + 2) & 0xff, ...b] }
    const imagen = [0xff, 0xda, 0x00, 0x04, 0x01, 0x02, 0x55, 0x66, 0x77, 0xff, 0xd9]
    const jpg = new Uint8Array([0xff, 0xd8, ...seg(0xe0, 'JFIF\0'), ...seg(0xe1, 'Exif\0\0GPS -27.36 -55.89 Canon'), ...seg(0xfe, 'comentario de Persona'), ...seg(0xdb, 'tabla'), ...imagen])
    const limpio = limpiarImagen(jpg, 'image/jpeg') as Uint8Array
    const t = texto(limpio)
    expect(t).not.toContain('GPS'); expect(t).not.toContain('Persona'); expect(t).toContain('JFIF'); expect(t).toContain('tabla')
    expect([...limpio.slice(-imagen.length)]).toEqual(imagen)
  })

  it('el PNG sale sin bloques de texto', () => {
    const chunk = (tipo: string, datos: string) => { const d = Buffer.from(datos, 'latin1'); const l = Buffer.alloc(4); l.writeUInt32BE(d.length); return [...l, ...Buffer.from(tipo), ...d, 0, 0, 0, 0] }
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, ...chunk('IHDR', 'xxxxxxxxxxxxx'), ...chunk('tEXt', 'Author\0Persona'), ...chunk('IDAT', 'pixeles'), ...chunk('IEND', '')])
    const t = texto(limpiarImagen(png, 'image/png'))
    expect(t).not.toContain('Persona'); expect(t).toContain('IDAT'); expect(t).toContain('IEND')
  })
})
