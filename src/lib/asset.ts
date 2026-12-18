/** Arma la dirección de un archivo de /public respetando la base del build. */
export function asset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}
