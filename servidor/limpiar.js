/**
 * Borra los datos ocultos de las fotos antes de guardarlas: ubicación GPS, cámara, fecha, autor y programa.
 * Recorre los bloques del archivo y deja solo los de la imagen, sin decodificarla (es rápido y no cambia la calidad).
 * Los PDF se limpian en el navegador antes de subirlos (src/lib/limpiar.ts).
 */

/** JPEG: saca APP1 (EXIF y XMP), APP13 (IPTC) y comentarios. */
function jpeg(d) {
  if (d[0] !== 0xff || d[1] !== 0xd8) return d
  const partes = [d.subarray(0, 2)]
  let i = 2
  while (i + 4 <= d.length && d[i] === 0xff) {
    const marca = d[i + 1]
    if (marca === 0xda) break // empieza la imagen: se copia el resto tal cual
    const largo = (d[i + 2] << 8) | d[i + 3]
    const fin = i + 2 + largo
    if (fin > d.length) return d
    const sacar = marca === 0xe1 || marca === 0xed || marca === 0xfe
    if (!sacar) partes.push(d.subarray(i, fin))
    i = fin
  }
  partes.push(d.subarray(i))
  return unir(partes)
}

/** PNG: saca los bloques de texto, EXIF y fecha. */
function png(d) {
  const firma = [0x89, 0x50, 0x4e, 0x47]
  if (!firma.every((b, k) => d[k] === b)) return d
  const fuera = new Set(['tEXt', 'zTXt', 'iTXt', 'eXIf', 'tIME'])
  const partes = [d.subarray(0, 8)]
  let i = 8
  while (i + 12 <= d.length) {
    const largo = ((d[i] << 24) | (d[i + 1] << 16) | (d[i + 2] << 8) | d[i + 3]) >>> 0
    const tipo = String.fromCharCode(d[i + 4], d[i + 5], d[i + 6], d[i + 7])
    const fin = i + 12 + largo
    if (fin > d.length) return d
    if (!fuera.has(tipo)) partes.push(d.subarray(i, fin))
    i = fin
  }
  return unir(partes)
}

/** WebP: saca los bloques EXIF y XMP y apaga sus marcas en el encabezado. */
function webp(d) {
  const txt = (a, b) => String.fromCharCode(...d.subarray(a, b))
  if (txt(0, 4) !== 'RIFF' || txt(8, 12) !== 'WEBP') return d
  const partes = []
  let i = 12
  while (i + 8 <= d.length) {
    const tipo = txt(i, i + 4)
    const largo = (d[i + 4] | (d[i + 5] << 8) | (d[i + 6] << 16) | (d[i + 7] << 24)) >>> 0
    const fin = i + 8 + largo + (largo % 2)
    if (fin > d.length) return d
    if (tipo !== 'EXIF' && tipo !== 'XMP ') {
      const bloque = d.slice(i, fin)
      if (tipo === 'VP8X') bloque[8] &= ~0x0c
      partes.push(bloque)
    }
    i = fin
  }
  const cuerpo = unir(partes)
  const cab = new Uint8Array(12)
  cab.set(d.subarray(0, 12))
  const total = cuerpo.length + 4
  cab[4] = total & 0xff; cab[5] = (total >> 8) & 0xff; cab[6] = (total >> 16) & 0xff; cab[7] = (total >> 24) & 0xff
  return unir([cab, cuerpo])
}

function unir(partes) {
  const out = new Uint8Array(partes.reduce((n, p) => n + p.length, 0))
  let k = 0
  for (const p of partes) { out.set(p, k); k += p.length }
  return out
}

/** Devuelve la foto sin datos ocultos. Si algo no se reconoce, la deja como vino. */
export function limpiarImagen(datos, contentType) {
  try {
    if (contentType === 'image/jpeg') return jpeg(datos)
    if (contentType === 'image/png') return png(datos)
    if (contentType === 'image/webp') return webp(datos)
  } catch { /* queda como vino */ }
  return datos
}
