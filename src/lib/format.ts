const ars = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })

export function formatPrice(value: number) {
  return ars.format(value)
}

/** ["a", "b", "c"] -> "a, b o c" */
export function listaHumana(items: readonly string[]) {
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join(', ')} o ${items[items.length - 1]}`
}
