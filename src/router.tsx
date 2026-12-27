import { Navigate, createBrowserRouter, createHashRouter, useLocation, type RouteObject } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'

/**
 * La portada viene en el paquete principal para que cargue rápido.
 * El resto de las páginas se baja recién cuando se visitan.
 */
/** /aprende se dividió: los enlaces viejos van a la página que corresponde. */
function AprendeViejo() {
  const { hash, search } = useLocation()
  const destino = search.includes('ingrediente') || hash === '#ingredientes' ? `/ingredientes${search}` : hash.startsWith('#receta') ? `/recetas${hash === '#recetas' ? '' : hash}` : '/moringa'
  return <Navigate to={destino} replace />
}

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/tienda', lazy: async () => ({ Component: (await import('@/pages/ShopPage')).ShopPage }) },
      { path: '/producto/:slug', lazy: async () => ({ Component: (await import('@/pages/ProductPage')).ProductPage }) },
      { path: '/moringa', lazy: async () => ({ Component: (await import('@/pages/MoringaPage')).MoringaPage }) },
      { path: '/ingredientes', lazy: async () => ({ Component: (await import('@/pages/IngredientsPage')).IngredientsPage }) },
      { path: '/recetas', lazy: async () => ({ Component: (await import('@/pages/RecipesPage')).RecipesPage }) },
      // Direcciones viejas: /aprende se dividió en tres páginas.
      { path: '/aprende', element: <AprendeViejo /> },
      { path: '/nosotros', lazy: async () => ({ Component: (await import('@/pages/AboutPage')).AboutPage }) },
      { path: '/contacto', lazy: async () => ({ Component: (await import('@/pages/ContactPage')).ContactPage }) },
      { path: '/checkout', lazy: async () => ({ Component: (await import('@/pages/CheckoutPage')).CheckoutPage }) },
      { path: '/pedido', lazy: async () => ({ Component: (await import('@/pages/OrderPage')).OrderPage }) },
      { path: '/privacidad', lazy: async () => ({ Component: (await import('@/pages/PrivacyPage')).PrivacyPage }) },
      { path: '/arrepentimiento', lazy: async () => ({ Component: (await import('@/pages/RefundPage')).RefundPage }) },
      { path: '*', lazy: async () => ({ Component: (await import('@/pages/NotFoundPage')).NotFoundPage }) },
    ],
  },
]

// Con VITE_ROUTER=hash las direcciones llevan # (sirve para GitHub Pages, que no reescribe rutas).
export const router = import.meta.env.VITE_ROUTER === 'hash' ? createHashRouter(routes) : createBrowserRouter(routes)
