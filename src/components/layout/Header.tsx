import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'
import { useCart } from '@/state/cart'
import { AnnouncementBar } from './AnnouncementBar'
import { MainMenu } from './MainMenu'
import { navigation } from './navigation'

/**
 * Encabezado: barra de avisos arriba y, debajo, una fila de tres partes.
 * A la izquierda el menú y "Tienda", en el centro el logo, a la derecha "La moringa" y el pedido.
 * La barra de avisos se va con el scroll; la fila del logo queda pegada arriba.
 */
export function Header() {
  const { pathname, search } = useLocation()
  const { count, open } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(false)

  useEffect(() => setMenuOpen(false), [pathname, search])

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])


  return (
    <>
      <AnnouncementBar />
      <header className={`sticky top-0 z-40 bg-fondo transition-shadow ${compact || menuOpen ? 'shadow-[0_1px_0_var(--color-linea)]' : ''}`}>
        {/* El alto de la fila es fijo: si cambiara al hacer scroll, la página se movería y el encabezado temblaría. Solo el logo se achica, con transform. */}
        {/* Compu: logo, las seis secciones y el carrito. Celular: tres rayas con las mismas seis secciones, logo y carrito. */}
        <div className="contenedor grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center md:h-24 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
          <div className="flex items-center lg:hidden">
            <button onClick={() => setMenuOpen((v) => !v)} className="-ml-2 grid size-11 place-items-center" aria-expanded={menuOpen} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}>
              <Icon name={menuOpen ? 'close' : 'menu'} className="size-6" />
            </button>
          </div>

          <Link to="/" aria-label="El Moringuero, inicio" className="shrink-0">
            <Logo className={`h-12 w-auto origin-center transition-transform duration-300 md:h-[4.6rem] lg:origin-left ${compact ? 'md:scale-[.78]' : ''}`} />
          </Link>

          <nav aria-label="Secciones" className="hidden items-center justify-center gap-6 lg:flex xl:gap-9">
            {navigation.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `font-serif text-[1.15rem] whitespace-nowrap transition-colors hover:text-verde-oscuro xl:text-[1.28rem] ${isActive ? 'text-verde-oscuro underline decoration-lima decoration-2 underline-offset-[.45em]' : 'text-verde'}`}>{n.label}</NavLink>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-1 lg:gap-3">
            <Link to="/mis-pedidos" className="grid size-11 place-items-center lg:flex lg:w-auto lg:gap-2 lg:px-1" aria-label="Mis pedidos" title="Mis pedidos">
              <Icon name="box" className="size-6" />
              <span className="hidden text-[0.85rem] font-bold whitespace-nowrap xl:inline">Mis pedidos</span>
            </Link>
            <button onClick={open} className="relative -mr-2 grid size-11 place-items-center" aria-label={`Tu pedido, ${count} productos`}>
              <Icon name="basket" className="size-7" />
              {count > 0 && <span key={count} className="absolute top-0.5 right-0 grid size-5 animate-[latido_.45s_ease-out] place-items-center rounded-full bg-lima text-[0.7rem] font-bold text-verde-oscuro">{count}</span>}
            </button>
          </div>
        </div>
        {menuOpen && <div className="lg:hidden"><MainMenu onNavigate={() => setMenuOpen(false)} /></div>}
      </header>
      {menuOpen && <button aria-hidden="true" tabIndex={-1} onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 cursor-default bg-tinta/25 lg:hidden" />}
    </>
  )
}
