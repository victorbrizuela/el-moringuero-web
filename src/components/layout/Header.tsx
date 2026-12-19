import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'
import { useCart } from '@/state/cart'
import { AnnouncementBar } from './AnnouncementBar'
import { MainMenu } from './MainMenu'
import { headerLinks } from './navigation'

/**
 * Encabezado: barra de avisos arriba y, debajo, una fila de tres partes.
 * A la izquierda el menú y "Tienda", en el centro el logo, a la derecha "Conocé la moringa" y el pedido.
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

  const navLink = 'hidden font-serif text-[1.3rem] text-verde transition-colors hover:text-verde-oscuro lg:block'

  return (
    <>
      <AnnouncementBar />
      <header className={`sticky top-0 z-40 bg-fondo transition-shadow ${compact || menuOpen ? 'shadow-[0_1px_0_var(--color-linea)]' : ''}`}>
        {/* El alto de la fila es fijo: si cambiara al hacer scroll, la página se movería y el encabezado temblaría. Solo el logo se achica, con transform. */}
        <div className="contenedor grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center md:h-24">
          <div className="flex items-center">
            <button onClick={() => setMenuOpen((v) => !v)} className="-ml-2 grid size-11 place-items-center" aria-expanded={menuOpen} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}>
              <Icon name={menuOpen ? 'close' : 'menu'} className="size-6" />
            </button>
            <Link to={headerLinks.left.to} className={`${navLink} mx-auto`}>{headerLinks.left.label}</Link>
          </div>

          <Link to="/" aria-label="El Moringuero, inicio" className="shrink-0">
            <Logo className={`h-12 w-auto origin-center transition-transform duration-300 md:h-[4.6rem] ${compact ? 'md:scale-[.78]' : ''}`} />
          </Link>

          <div className="flex items-center justify-end">
            <Link to={headerLinks.right.to} className={`${navLink} mx-auto`}>{headerLinks.right.label}</Link>
            <button onClick={open} className="relative -mr-2 grid size-11 place-items-center" aria-label={`Tu pedido, ${count} productos`}>
              <Icon name="basket" className="size-7" />
              {count > 0 && <span key={count} className="absolute top-0.5 right-0 grid size-5 animate-[latido_.45s_ease-out] place-items-center rounded-full bg-lima text-[0.7rem] font-bold text-verde-oscuro">{count}</span>}
            </button>
          </div>
        </div>
        {menuOpen && <MainMenu onNavigate={() => setMenuOpen(false)} />}
      </header>
      {menuOpen && <button aria-hidden="true" tabIndex={-1} onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 cursor-default bg-tinta/25" />}
    </>
  )
}
