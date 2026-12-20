/**
 * Datos de la cuenta para transferir. Corre como función de Vercel y lee las variables de entorno
 * que se cargan en Vercel > Settings > Environment Variables. Así el alias y el CBU no quedan
 * escritos en el repositorio ni en el código que baja el navegador: solo se piden cuando
 * alguien elige pagar por transferencia en su pedido.
 *
 * Variables: TRANSFERENCIA_ALIAS, TRANSFERENCIA_CBU, TRANSFERENCIA_TITULAR, TRANSFERENCIA_BANCO.
 */
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Robots-Tag', 'noindex')
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Método no permitido' })
    return
  }
  const datos = {
    alias: process.env.TRANSFERENCIA_ALIAS || '',
    cbu: process.env.TRANSFERENCIA_CBU || '',
    titular: process.env.TRANSFERENCIA_TITULAR || '',
    banco: process.env.TRANSFERENCIA_BANCO || '',
  }
  if (!datos.alias && !datos.cbu) {
    res.status(404).json({ error: 'Sin datos cargados' })
    return
  }
  res.status(200).json(datos)
}
