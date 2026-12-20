// Después del build: copia dist/index.html a dist/<ruta>/index.html con el título, la descripción
// y la imagen de cada página. Así, al compartir un link por WhatsApp o redes, se ve la página correcta
// (esos servicios no ejecutan JavaScript). Vercel sirve estos archivos antes de la regla que manda todo a index.html.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'

const base = (process.env.SITE_URL || 'https://el-moringuero-web.vercel.app').replace(/\/$/, '')
const dist = new URL('../dist/', import.meta.url)
const conPortada = readFileSync(new URL('index.html', dist), 'utf8')
// La foto de la portada se precarga solo en el inicio.
const html = conPortada.replace(/\s*<!-- Foto de la portada[^>]*-->\s*<link rel="preload" as="image"[^>]*>/, '')
const marca = 'El Moringuero'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const paginas = [
  { ruta: 'tienda', titulo: 'Tienda', desc: 'Moringa en comprimidos, cápsulas, polvo y hoja triturada, y fórmulas con cúrcuma, magnesio, hibisco y hongos.' },
  { ruta: 'nosotros', titulo: 'Nosotros', desc: 'Somos una empresa familiar de Olegario Víctor Andrade, Misiones. Cultivamos moringa en el entorno de la selva misionera, la secamos a la sombra y elaboramos nuestros productos.' },
  { ruta: 'aprende', titulo: 'Qué es la moringa', desc: 'De dónde viene la moringa, a qué sabe, qué aporta y cómo sumarla al mate, al batido o a la ensalada. Con fuentes.' },
  { ruta: 'arrepentimiento', titulo: 'Botón de arrepentimiento', desc: 'Si compraste en El Moringuero, podés arrepentirte dentro de los 10 días corridos desde que recibiste el pedido.' },
  { ruta: 'contacto', titulo: 'Contacto', desc: 'Comprá por WhatsApp o en Mercado Libre. Envíos a todo el país, retiro en Posadas y 5 % de descuento pagando por transferencia.' },
]

const src = readFileSync(new URL('../src/data/products.ts', import.meta.url), 'utf8')
const campo = (b, k) => (b.match(new RegExp(`${k}: "([^"]*)"`)) || [])[1]
for (const b of src.split(/\n  \{\n/).slice(1)) {
  const slug = campo(b, 'slug')
  if (!slug) continue
  const og = existsSync(new URL(`../public/og/${slug}.jpg`, import.meta.url)) ? `og/${slug}.jpg` : undefined
  paginas.push({ ruta: `producto/${slug}`, titulo: campo(b, 'name'), desc: `${campo(b, 'summary')} ${campo(b, 'presentation')}.`, og })
}

for (const p of paginas) {
  const titulo = `${p.titulo} · ${marca}`
  const out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(titulo)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(p.desc)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(titulo)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(p.desc)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${base}/${p.ruta}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${base}/${p.ruta}`)
    .replace(/(<meta property="og:image" content=")[^"]*/, `$1${base}/${p.og ?? 'og.jpg'}`)
  const dir = new URL(`${p.ruta}/`, dist)
  mkdirSync(dir, { recursive: true })
  writeFileSync(new URL('index.html', dir), out)
}
// Una dirección de producto que no existe cae en el 404 de Vercel: que muestre el sitio con su página de error.
writeFileSync(new URL('404.html', dist), html.replace(/<title>[^<]*<\/title>/, `<title>Página no encontrada · ${marca}</title>`).replace(/\s*<link rel="canonical"[^>]*>/, ''))
console.log(`meta por página: ${paginas.length} páginas`)
