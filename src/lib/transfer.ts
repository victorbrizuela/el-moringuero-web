/** Datos de la cuenta para transferir, tal como los devuelve api/datos-transferencia.js. */
export interface TransferData {
  alias: string
  cbu: string
  titular: string
  banco: string
}

/**
 * Pide los datos de la cuenta a la función de Vercel. Devuelve null si no se pueden mostrar:
 * en GitHub Pages (no corre funciones), si todavía no se cargaron o si falla la conexión.
 * En esos casos el sitio avisa que los datos se envían por WhatsApp.
 */
export async function fetchTransferData(): Promise<TransferData | null> {
  if (import.meta.env.VITE_ROUTER === 'hash') return null
  try {
    const res = await fetch('/api/datos-transferencia', { cache: 'no-store' })
    if (!res.ok) return null
    const data = (await res.json()) as TransferData
    return data.alias || data.cbu ? data : null
  } catch {
    return null
  }
}
