/**
 * Cloudflare Pages Functions: todas las rutas /api/* van al servidor compartido (servidor/rutas.js),
 * el mismo que usa Vercel desde api/. Las claves se cargan en Cloudflare > Workers & Pages >
 * el-moringuero > Settings > Variables and Secrets.
 */
import process from 'node:process'
import { rutas } from '../../servidor/rutas.js'

export async function onRequest({ request, env }) {
  // Las variables de Cloudflare pasan a process.env, que es donde las lee el servidor.
  for (const [clave, valor] of Object.entries(env)) if (typeof valor === 'string') process.env[clave] ??= valor
  const ruta = rutas[new URL(request.url).pathname.replace(/\/$/, '')]
  if (!ruta) return new Response(JSON.stringify({ error: 'No encontrado' }), { status: 404, headers: { 'Content-Type': 'application/json' } })
  try {
    return await ruta(request)
  } catch {
    return new Response(JSON.stringify({ error: 'No pudimos procesar el pedido. Probá de nuevo.' }), { status: 500, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
  }
}
