import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'
import { useCart } from '@/state/cart'
import { navigation } from './navigation'
import { whatsappLink } from '@/lib/whatsapp'
import { site } from '@/config/site'

/**
 * Encabezado fijo. En la portada arranca transparente sobre la foto
 * y se vuelve sólido al bajar; en el resto de las páginas siempre es sólido.
 */
export function Header() {
  const { pathname } = useLocation()
  const { count, open } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const overHero = pathname === '/' && !scrolled && !menuOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${overHero ? 'text-papel' : 'border-b border-linea/70 bg-fondo/92 text-tinta backdrop-blur-md'}`}>
      <div className="contenedor flex h-16 items-center justify-between gap-6 md:h-20">
        <Link to="/" aria-label="El Moringuero, inicio" className="shrink-0">
          <Logo variant={overHero ? 'claro' : 'color'} className="h-12 w-auto md:h-16" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 text-[0.92rem] lg:flex">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `border-b py-1 transition-colors hover:border-current ${isActive ? 'border-current' : 'border-transparent'}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button onClick={open} className="relative flex h-11 items-center gap-2 rounded-full px-3 text-[0.92rem] transition-colors hover:bg-current/10" aria-label={`Tu pedido, ${count} productos`}>
            <Icon name="bag" />
            <span className="hidden sm:inline">Pedido</span>
            {count > 0 && <span key={count} className="grid size-5 animate-[latido_.45s_ease-out] place-items-center rounded-full bg-terracota text-[0.68rem] font-semibold text-papel">{count}</span>}
          </button>
          <button onClick={() => setMenuOpen((v) => !v)} className="grid size-11 place-items-center rounded-full lg:hidden" aria-expanded={menuOpen} aria-controls="menu-movil" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}>
            <Icon name={menuOpen ? 'close' : 'menu'} className="size-6" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="menu-movil" aria-label="Principal" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-linea bg-fondo lg:hidden">
          <ul className="contenedor grid py-6">
            {navigation.map((item) => (
              <li key={item.to} className="border-b border-linea">
                <NavLink to={item.to} end={item.to === '/'} className="flex items-center justify-between py-5 font-serif text-3xl">
                  {item.label}
                  <Icon name="arrow" className="size-5 text-suave" />
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="contenedor grid gap-3 pb-10">
            <Link to="/tienda" className="btn btn-primario w-full">Ver la tienda</Link>
            <a href={whatsappLink('Hola, les escribo desde el sitio de El Moringuero.')} target="_blank" rel="noopener" className="btn btn-contorno w-full"><Icon name="chat" />Escribinos por WhatsApp</a>
            <p className="pt-4 text-center text-sm text-suave">Moringa de cultivo propio en {site.origin}</p>
          </div>
        </nav>
      )}
    </header>
  )
}
