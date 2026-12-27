/**
 * Borra los datos ocultos de un archivo antes de subirlo.
 * - PDF: autor, programa con que se hizo, título, fechas y el bloque XMP. Se copian solo las páginas a un
 *   documento nuevo, así tampoco quedan versiones anteriores ni objetos sueltos dentro del archivo.
 * - Fotos: se vuelven a dibujar, lo que saca ubicación GPS, cámara y fecha. El servidor lo repasa igual.
 * Si no se puede limpiar (PDF protegido, formato raro), se sube como está.
 */
export async function limpiarArchivo(archivo: File): Promise<File> {
  try {
    if (archivo.type === 'application/pdf') return await pdf(archivo)
    if (archivo.type.startsWith('image/')) return await imagen(archivo)
  } catch { /* se sube como está */ }
  return archivo
}

async function pdf(archivo: File): Promise<File> {
  const { PDFDocument, PDFName } = await import('pdf-lib')
  const origen = await PDFDocument.load(await archivo.arrayBuffer(), { updateMetadata: false })
  // Se copian solo las páginas a un documento nuevo: lo demás (autor, programa, fechas, XMP, objetos sueltos) no viaja.
  const doc = await PDFDocument.create({ updateMetadata: false })
  for (const pagina of await doc.copyPages(origen, origen.getPageIndices())) {
    pagina.node.delete(PDFName.of('Metadata'))
    pagina.node.delete(PDFName.of('PieceInfo'))
    doc.addPage(pagina)
  }
  const bytes = await doc.save({ updateFieldAppearances: false })
  return new File([bytes as BlobPart], 'documento.pdf', { type: 'application/pdf' })
}

async function imagen(archivo: File): Promise<File> {
  const foto = await createImageBitmap(archivo)
  const lado = Math.min(1, 2400 / Math.max(foto.width, foto.height))
  const lienzo = document.createElement('canvas')
  lienzo.width = Math.round(foto.width * lado)
  lienzo.height = Math.round(foto.height * lado)
  lienzo.getContext('2d')!.drawImage(foto, 0, 0, lienzo.width, lienzo.height)
  const tipo = archivo.type === 'image/png' ? 'image/png' : 'image/jpeg'
  const blob = await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, tipo, 0.9))
  if (!blob) return archivo
  return new File([blob], tipo === 'image/png' ? 'imagen.png' : 'imagen.jpg', { type: tipo })
}
