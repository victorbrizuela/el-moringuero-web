import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { needs, formats, lines } from '@/data/taxonomy'
import { featuredProducts, catalog } from '@/lib/catalog'
import { navigation } from './navigation'

type Grupo = { id: string; label: string; links: { to: string; label: string }[] }

const usedFormats = formats.filter((f) => catalog.some((p) => p.format === f.id))

/** Grupos de la tienda. Cada enlace lleva a la tienda filtrada o a la ficha del producto. */
function gruposDeTienda(): Grupo[] {
  return [
    { id: 'elegidos', label: 'Más elegidos', links: featuredProducts(4).map((p) => ({ to: `/producto/${p.slug}`, label: p.name })) },
    { id: 'linea', label: 'Por línea', links: lines.map((l) => ({ to: `/tienda?linea=${l.id}`, label: l.name })) },
    { id: 'objetivo', label: 'Por objetivo', links: needs.map((n) => ({ to: `/tienda?para=${n.id}`, label: n.name })) },
    { id: 'formato', label: 'Por formato', links: usedFormats.map((f) => ({ to: `/tienda?formato=${f.id}`, label: f.name })) },
  ].filter((g) => g.links.length > 0)
}

/**
 * Menú de celular (en compu las secciones van en la barra de arriba).
 * Tienda se abre en grupos; cada grupo muestra sus enlaces ahí mismo, debajo.
 * Todo enlace navega y cierra el menú.
 */
export function MainMenu({ onNavigate }: { onNavigate: () => void }) {
  const [tiendaAbierta, setTiendaAbierta] = useState(true)
  const [grupo, setGrupo] = useState<string | null>(null)
  const grupos = gruposDeTienda()

  return (
    <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] animate-[aparecer_.25s_ease] overflow-y-auto border-b border-linea bg-fondo shadow-[0_24px_40px_-24px_rgba(69,68,58,.35)]">
      <nav aria-label="Menú principal" className="contenedor py-6">
        <ul className="grid gap-1">
          <li>
            <button
              type="button"
              onClick={() => setTiendaAbierta((v) => !v)}
              aria-expanded={tiendaAbierta}
              className="flex min-h-12 w-full items-center justify-between font-serif text-[1.65rem]"
            >
              {navigation[0].label} <Icon name={tiendaAbierta ? 'up' : 'down'} className="size-4" />
            </button>
            {tiendaAbierta && (
              <ul className="mb-3 grid gap-1 border-l border-linea pl-4">
                <li>
                  <Link to="/tienda" onClick={onNavigate} className="flex min-h-11 items-center font-bold text-verde-oscuro">
                    Ver todos los productos
                  </Link>
                </li>
                {grupos.map((g) => {
                  const abierto = grupo === g.id
                  return (
                    <li key={g.id}>
                      <button
                        type="button"
                        onClick={() => setGrupo(abierto ? null : g.id)}
                        aria-expanded={abierto}
                        className="flex min-h-11 w-full items-center justify-between text-left font-serif text-[1.15rem]"
                      >
                        {g.label} <Icon name={abierto ? 'up' : 'down'} className="size-3.5" />
                      </button>
                      {abierto && (
                        <ul className="mb-2 grid gap-0.5 pl-3">
                          {g.links.map((l) => (
                            <li key={l.to}>
                              <Link to={l.to} onClick={onNavigate} className="flex min-h-10 items-center text-[0.98rem] text-suave hover:text-verde">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </li>
          {navigation.slice(1).map((item) => (
            <li key={item.to}>
              <Link to={item.to} onClick={onNavigate} className="flex min-h-12 items-center font-serif text-[1.65rem] transition-colors hover:text-verde">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/mis-pedidos" onClick={onNavigate} className="mt-4 flex min-h-12 items-center gap-2 border-t border-linea pt-4 font-bold">
          <Icon name="box" className="size-5" />Mis pedidos
        </Link>
        <Link to="/contacto#como-pagar" onClick={onNavigate} className="mt-6 grid w-fit grid-cols-[auto_auto] overflow-hidden rounded-lg border border-tinta text-[0.9rem] leading-tight">
          <span className="px-4 py-2.5 font-bold">Pagando por<br />transferencia</span>
          <span className="grid place-items-center bg-lima-suave px-3 font-serif text-[1.05rem]">5 %<br />off</span>
        </Link>
      </nav>
    </div>
  )
}
