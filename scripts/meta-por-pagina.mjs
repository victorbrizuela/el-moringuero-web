// Después del build: copia dist/index.html a dist/<ruta>.html con el título, la descripción
// y la imagen de cada página. Así, al compartir un link por WhatsApp o redes, se ve la página correcta
// (esos servicios no ejecutan JavaScript). Cloudflare Pages sirve dist/tienda.html en /tienda; Vercel, con las reglas de vercel.json.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

// La dirección pública sale de direccion.json (una sola para todo el sitio).
const base = JSON.parse(readFileSync(new URL('../direccion.json', import.meta.url), 'utf8')).sitio.replace(/\/$/, '')
const dist = new URL('../dist/', import.meta.url)
const conPortada = readFileSync(new URL('index.html', dist), 'utf8')
// La foto de la portada se precarga solo en el inicio.
const html = conPortada.replace(/\s*<!-- Foto de la portada[^>]*-->\s*<link rel="preload" as="image"[^>]*>/, '')
const marca = 'El Moringuero'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const paginas = [
  { ruta: 'tienda', titulo: 'Tienda', desc: 'Moringa en comprimidos, cápsulas, polvo y triturada, y suplementos con cúrcuma, magnesio, hibiscus, reishi y melena de león.' },
  { ruta: 'nosotros', titulo: 'Nosotros', desc: 'Moringa de cultivo propio en el entorno de la selva misionera. Más de 15 años en Olegario Víctor Andrade, Misiones.' },
  { ruta: 'moringa', titulo: 'La moringa', desc: 'De dónde viene la moringa, qué aporta la hoja seca, a qué sabe y cómo se toma. Con fuentes.' },
  { ruta: 'ingredientes', titulo: 'Ingredientes', desc: 'Qué es cada ingrediente de nuestros productos y para qué se usa.' },
  { ruta: 'recetas', titulo: 'Recetas', desc: 'Recetas con moringa en polvo y triturada: mate, batidos, limonada, chipa, hummus y aderezos.' },
  { ruta: 'privacidad', titulo: 'Privacidad', desc: 'Cómo usamos los datos que nos das al comprar.' },
  { ruta: 'arrepentimiento', titulo: 'Botón de arrepentimiento', desc: 'Si compraste en El Moringuero, podés arrepentirte dentro de los 10 días corridos desde que recibiste el pedido.' },
  // Páginas que arma el navegador: tienen su archivo para que Cloudflare las sirva, sin indexarse.
  { ruta: 'checkout', titulo: 'Finalizar compra', desc: 'Datos de envío y pago.', privada: true },
  { ruta: 'pedido', titulo: 'Tu pedido', desc: 'Estado de tu pedido.', privada: true },
  { ruta: 'mis-pedidos', titulo: 'Mis pedidos', desc: 'Seguí tu pedido con el número y tu correo.', privada: true },
  { ruta: 'panel', titulo: 'Panel de pedidos', desc: 'Panel de pedidos.', privada: true },
  { ruta: 'aprende', titulo: 'La moringa', desc: 'De dónde viene la moringa, qué aporta la hoja seca, a qué sabe y cómo se toma.', privada: true },
  { ruta: 'contacto', titulo: 'Contacto', desc: 'Escribinos por WhatsApp o comprá en la tienda. Envíos a todo el país, retiro en Posadas y 5 % de descuento pagando por transferencia.' },
]

for (const p of JSON.parse(readFileSync(new URL('./.catalogo.json', import.meta.url), 'utf8'))) {
  const og = existsSync(new URL(`../public/og/${p.slug}.jpg`, import.meta.url)) ? `og/${p.slug}.jpg` : undefined
  paginas.push({ ruta: `producto/${p.slug}`, titulo: p.name, desc: p.presentation ? `${p.summary} ${p.presentation}.` : p.summary, og })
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
    .replace(/(<\/title>)/, p.privada ? '$1\n    <meta name="robots" content="noindex" />' : '$1')
  const archivo = new URL(`${p.ruta}.html`, dist)
  mkdirSync(dirname(fileURLToPath(archivo)), { recursive: true })
  writeFileSync(archivo, out)
}
// Una dirección que no existe cae en el 404: que muestre el sitio con su página de error.
writeFileSync(new URL('404.html', dist), html.replace(/<title>[^<]*<\/title>/, `<title>Página no encontrada · ${marca}</title>`).replace(/\s*<link rel="canonical"[^>]*>/, ''))
console.log(`meta por página: ${paginas.length} páginas`)
