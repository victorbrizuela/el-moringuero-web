import { beforeAll, describe, expect, it } from 'vitest'
// @ts-expect-error módulo JS del servidor
import { crearSesion, leerSesion, llavePedido, llaveValida } from '../../servidor/acceso.js'

beforeAll(() => { process.env.SUPABASE_SECRET_KEY = 'clave-de-prueba' })

describe('acceso a Mis pedidos', () => {
  it('la llave abre solo su pedido', () => {
    const llave = llavePedido('10001')
    expect(llaveValida('10001', llave)).toBe(true)
    expect(llaveValida('10002', llave)).toBe(false)
    expect(llaveValida('10001', '')).toBe(false)
  })
  it('la sesión guarda el correo y no se puede falsificar', () => {
    const s = crearSesion('cliente@ejemplo.com')
    expect(leerSesion(s)).toBe('cliente@ejemplo.com')
    const [datos] = s.split('.')
    const otra = Buffer.from(JSON.stringify({ e: 'otro@ejemplo.com', x: Date.now() + 1e9 })).toString('base64url')
    expect(leerSesion(`${otra}.${s.split('.')[1]}`)).toBeNull()
    expect(leerSesion(`${datos}.firma`)).toBeNull()
  })
})
