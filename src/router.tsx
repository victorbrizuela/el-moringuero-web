import { createBrowserRouter, createHashRouter, type RouteObject } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'

/**
 * La portada viene en el paquete principal para que cargue rápido.
 * El resto de las páginas se baja recién cuando se visitan.
 */
const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/tienda', lazy: async () => ({ Component: (await import('@/pages/ShopPage')).ShopPage }) },
      { path: '/producto/:slug', lazy: async () => ({ Component: (await import('@/pages/ProductPage')).ProductPage }) },
      { path: '/aprende', lazy: async () => ({ Component: (await import('@/pages/LearnPage')).LearnPage }) },
      { path: '/nosotros', lazy: async () => ({ Component: (await import('@/pages/AboutPage')).AboutPage }) },
      { path: '/contacto', lazy: async () => ({ Component: (await import('@/pages/ContactPage')).ContactPage }) },
      { path: '/arrepentimiento', lazy: async () => ({ Component: (await import('@/pages/RefundPage')).RefundPage }) },
      { path: '*', lazy: async () => ({ Component: (await import('@/pages/NotFoundPage')).NotFoundPage }) },
    ],
  },
]

// Con VITE_ROUTER=hash las direcciones llevan # (sirve para GitHub Pages, que no reescribe rutas).
export const router = import.meta.env.VITE_ROUTER === 'hash' ? createHashRouter(routes) : createBrowserRouter(routes)
