import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { CartDrawer } from './CartDrawer'
import { LeafTrail } from './LeafTrail'

export function Layout() {
  const { pathname, hash } = useLocation()

  // Al cambiar de página vuelve arriba, salvo que el enlace apunte a una sección (#).
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <>
      <button onClick={() => document.getElementById('contenido')?.focus()} className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-papel focus:px-4 focus:py-2">Ir al contenido</button>
      <Header />
      <main id="contenido" tabIndex={-1} className="relative isolate overflow-x-clip outline-none">
        <LeafTrail />
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </>
  )
}
