import { beforeAll, describe, expect, it } from 'vitest'
// @ts-expect-error módulo JS del servidor
import { crearSesion, crearSesionPanel, leerSesion, llavePedido, llaveValida, sesionPanelValida } from '../../servidor/acceso.js'

beforeAll(() => { process.env.SUPABASE_SECRET_KEY = 'clave-de-prueba'; process.env.PANEL_CLAVE = 'clave-del-panel-1' })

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

describe('sesión del panel', () => {
  it('vale para el panel y no sirve la de Mis pedidos', () => {
    expect(sesionPanelValida(crearSesionPanel())).toBe(true)
    expect(sesionPanelValida(crearSesion('cliente@ejemplo.com'))).toBe(false)
    expect(leerSesion(crearSesionPanel())).toBeNull()
    expect(sesionPanelValida('')).toBe(false)
  })
  it('se cierra si cambia la clave del panel', () => {
    const s = crearSesionPanel()
    process.env.PANEL_CLAVE = 'otra-clave-del-panel'
    expect(sesionPanelValida(s)).toBe(false)
    process.env.PANEL_CLAVE = 'clave-del-panel-1'
  })
})
