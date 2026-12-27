/**
 * Datos de la cuenta para transferir, de las variables TRANSFERENCIA_ALIAS, TRANSFERENCIA_CBU,
 * TRANSFERENCIA_TITULAR y TRANSFERENCIA_BANCO. No quedan escritos en el repositorio ni en el código del navegador.
 */
import { json, noPermitido } from '../respuesta.js'

export default async function datosTransferencia(request) {
  if (request.method !== 'GET') return noPermitido()
  const datos = {
    alias: process.env.TRANSFERENCIA_ALIAS || '',
    cbu: process.env.TRANSFERENCIA_CBU || '',
    titular: process.env.TRANSFERENCIA_TITULAR || '',
    banco: process.env.TRANSFERENCIA_BANCO || '',
  }
  if (!datos.alias && !datos.cbu) return json({ error: 'Sin datos cargados' }, 404)
  return json(datos)
}
