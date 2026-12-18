import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Dos formas de compilar:
//   npm run build        -> rutas limpias (/tienda), para Vercel o un dominio propio.
//   npm run build:pages  -> rutas con # y direcciones relativas, para GitHub Pages o abrir el build en cualquier carpeta.
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? './' : '/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
}))
