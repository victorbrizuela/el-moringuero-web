import { Navigate, createBrowserRouter, createHashRouter, useLocation, type RouteObject } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { ErrorPage } from '@/pages/ErrorPage'

/**
 * La portada viene en el paquete principal para que cargue rápido.
 * El resto de las páginas se baja recién cuando se visitan.
 *
 * Si el sitio se publicó de nuevo mientras alguien lo tenía abierto, el archivo de la página que
 * pide ya no existe (cada publicación les cambia el nombre). En ese caso se recarga la página una
 * sola vez, para que baje la versión nueva, en vez de mostrar un error.
 */
const RECARGA = 'recarga-por-version'
async function pagina<T>(cargar: () => Promise<T>): Promise<T> {
  try {
    const m = await cargar()
    sessionStorage.removeItem(RECARGA)
    return m
  } catch (e) {
    if (!sessionStorage.getItem(RECARGA)) {
      sessionStorage.setItem(RECARGA, '1')
      window.location.reload()
      return new Promise<T>(() => {})
    }
    throw e
  }
}
/** /aprende se dividió: los enlaces viejos van a la página que corresponde. */
function AprendeViejo() {
  const { hash, search } = useLocation()
  const destino = search.includes('ingrediente') || hash === '#ingredientes' ? `/ingredientes${search}` : hash.startsWith('#receta') ? `/recetas${hash === '#recetas' ? '' : hash}` : '/moringa'
  return <Navigate to={destino} replace />
}

const routes: RouteObject[] = [
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/tienda', lazy: async () => ({ Component: (await pagina(() => import('@/pages/ShopPage'))).ShopPage }) },
      { path: '/producto/:slug', lazy: async () => ({ Component: (await pagina(() => import('@/pages/ProductPage'))).ProductPage }) },
      { path: '/moringa', lazy: async () => ({ Component: (await pagina(() => import('@/pages/MoringaPage'))).MoringaPage }) },
      { path: '/ingredientes', lazy: async () => ({ Component: (await pagina(() => import('@/pages/IngredientsPage'))).IngredientsPage }) },
      { path: '/recetas', lazy: async () => ({ Component: (await pagina(() => import('@/pages/RecipesPage'))).RecipesPage }) },
      // Direcciones viejas: /aprende se dividió en tres páginas.
      { path: '/aprende', element: <AprendeViejo /> },
      { path: '/nosotros', lazy: async () => ({ Component: (await pagina(() => import('@/pages/AboutPage'))).AboutPage }) },
      { path: '/contacto', lazy: async () => ({ Component: (await pagina(() => import('@/pages/ContactPage'))).ContactPage }) },
      { path: '/checkout', lazy: async () => ({ Component: (await pagina(() => import('@/pages/CheckoutPage'))).CheckoutPage }) },
      { path: '/pedido', lazy: async () => ({ Component: (await pagina(() => import('@/pages/OrderPage'))).OrderPage }) },
      { path: '/mis-pedidos', lazy: async () => ({ Component: (await pagina(() => import('@/pages/MyOrdersPage'))).MyOrdersPage }) },
      { path: '/panel', lazy: async () => ({ Component: (await pagina(() => import('@/pages/PanelPage'))).PanelPage }) },
      { path: '/privacidad', lazy: async () => ({ Component: (await pagina(() => import('@/pages/PrivacyPage'))).PrivacyPage }) },
      { path: '/arrepentimiento', lazy: async () => ({ Component: (await pagina(() => import('@/pages/RefundPage'))).RefundPage }) },
      { path: '*', lazy: async () => ({ Component: (await pagina(() => import('@/pages/NotFoundPage'))).NotFoundPage }) },
    ],
  },
]

// Con VITE_ROUTER=hash las direcciones llevan # (sirve para GitHub Pages, que no reescribe rutas).
export const router = import.meta.env.VITE_ROUTER === 'hash' ? createHashRouter(routes) : createBrowserRouter(routes)
