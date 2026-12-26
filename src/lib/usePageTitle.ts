import { useEffect } from 'react'
import { site } from '@/config/site'

const defaultDescription = 'Suplementos de moringa de cultivo propio en Misiones, y fórmulas con otras plantas y hongos. Comprimidos, cápsulas, polvo y moringa triturada, con envíos a todo el país.'

/** Título de la pestaña y descripción para buscadores, por página. */
export function usePageTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : `${site.name} · ${site.tagline}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description ?? defaultDescription)
  }, [title, description])
}
