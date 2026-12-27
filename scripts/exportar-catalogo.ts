// Deja en scripts/.catalogo.json las fichas que se publican (slug, nombre, resumen y presentación).
// Lo usan sitemap.mjs y meta-por-pagina.mjs, así leen el catálogo real (con los packs x2) y no un texto.
import { writeFileSync } from 'node:fs'
import { catalog } from '../src/lib/catalog'

const fichas = catalog.map(({ slug, name, summary, presentation }) => ({ slug, name, summary, presentation }))
writeFileSync(new URL('./.catalogo.json', import.meta.url), JSON.stringify(fichas, null, 2))
console.log(`catálogo: ${fichas.length} fichas`)
