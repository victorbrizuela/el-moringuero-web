// Genera public/sitemap.xml con las páginas y las fichas de producto.
// Corre antes de cada build (ver package.json). La dirección base sale de SITE_URL o del dominio de Vercel.
import { readFileSync, writeFileSync } from 'node:fs'

const base = (process.env.SITE_URL || 'https://el-moringuero-web.vercel.app').replace(/\/$/, '')
const productos = [...readFileSync(new URL('../src/data/products.ts', import.meta.url), 'utf8').matchAll(/slug: ["']([^"']+)["']/g)].map((m) => m[1])
const rutas = ['/', '/tienda', '/aprende', '/nosotros', '/contacto', '/arrepentimiento', ...productos.map((s) => `/producto/${s}`)]
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas.map((r) => `  <url><loc>${base}${r}</loc></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
writeFileSync(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)
console.log(`sitemap: ${rutas.length} direcciones`)
