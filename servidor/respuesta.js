/**
 * Ayudas para las rutas del servidor. Cada ruta recibe un Request estándar y devuelve un Response,
 * así el mismo código corre en Vercel (api/) y en Cloudflare Pages (functions/).
 */
const CABECERAS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }

export const json = (datos, estado = 200) =>
  new Response(JSON.stringify(datos), { status: estado, headers: { ...CABECERAS, 'Content-Type': 'application/json; charset=utf-8' } })

export const vacio = (estado = 200) => new Response(null, { status: estado, headers: CABECERAS })

export const archivo = (tipo, datos) => new Response(datos, { status: 200, headers: { ...CABECERAS, 'Content-Type': tipo } })

export const noPermitido = () => json({ error: 'Método no permitido' }, 405)

/** Lee el cuerpo JSON; si viene vacío o roto devuelve {}. */
export async function cuerpoJson(request) {
  try {
    const t = await request.text()
    return t ? JSON.parse(t) : {}
  } catch {
    return {}
  }
}

/** Lee el cuerpo como bytes, con tope. Tira Error('grande') si se pasa. */
export async function cuerpoBytes(request, maximo) {
  const largo = Number(request.headers.get('content-length') || 0)
  if (largo > maximo) throw new Error('grande')
  const datos = new Uint8Array(await request.arrayBuffer())
  if (datos.length > maximo) throw new Error('grande')
  return datos
}

/** Dirección pública del sitio: SITE_URL si está cargada, si no la del pedido. */
export const sitio = (request) => (process.env.SITE_URL || new URL(request.url).origin).replace(/\/$/, '')
