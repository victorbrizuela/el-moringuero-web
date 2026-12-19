/** Arma la dirección de un archivo de /public respetando la base del build. */
export function asset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}

/** Carpetas que tienen versión chica de 600 px (ver scripts/variantes.py y scripts/editorial.py). */
const WITH_SMALL = ['img/productos/', 'img/cultivo/', 'img/ingredientes/', 'img/editorial/']

/**
 * srcSet con la versión de 600 px y la original, para que el navegador elija según la pantalla.
 * Con `wide`, la original mide 2000 px y además hay una de 1200 (fotos a todo el ancho).
 */
export function srcSet(path: string, wide = false) {
  if (!WITH_SMALL.some((dir) => path.startsWith(dir))) return undefined
  const small = `${asset(path.replace(/\.webp$/, '-600.webp'))} 600w`
  if (wide) return `${small}, ${asset(path.replace(/\.webp$/, '-1200.webp'))} 1200w, ${asset(path)} 2000w`
  return `${small}, ${asset(path)} 1200w`
}

/** Tamaños típicos de las fotos en pantalla, para acompañar a srcSet. */
export const sizes = {
  quarter: '(min-width: 1024px) 25vw, 50vw',
  third: '(min-width: 640px) 33vw, 100vw',
  half: '(min-width: 768px) 50vw, 100vw',
  thumb: '160px',
  full: '100vw',
}
