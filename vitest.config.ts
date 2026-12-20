import { defineConfig } from 'vitest/config'

// Pruebas de datos y lógica (catálogo, pedido, reglas de redacción). Se corren con npm test.
export default defineConfig({
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  test: { include: ['src/**/*.test.ts'] },
})
