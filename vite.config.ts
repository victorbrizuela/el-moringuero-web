import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'

// Dirección pública del sitio (direccion.json): reemplaza %SITIO% en index.html.
const sitio = (JSON.parse(readFileSync(new URL('./direccion.json', import.meta.url), 'utf8')).sitio as string).replace(/\/$/, '')

// Dos formas de compilar:
//   npm run build        -> rutas limpias (/tienda), para Vercel o un dominio propio.
//   npm run build:pages  -> rutas con # y direcciones relativas, para GitHub Pages o abrir el build en cualquier carpeta.
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? './' : '/',
  plugins: [react(), tailwindcss(), { name: 'direccion', transformIndexHtml: (html) => html.replaceAll('%SITIO%', sitio) }],
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
}))
