/** Enlaces del encabezado, a los costados del logo. */
/** Secciones del sitio. El menú de tres rayas las muestra todas, con los mismos nombres que el encabezado. */
export const navigation = [
  { to: '/tienda', label: 'Tienda' },
  { to: '/moringa', label: 'La moringa' },
  { to: '/ingredientes', label: 'Ingredientes' },
  { to: '/recetas', label: 'Recetas' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

/** Enlaces del encabezado, a los costados del logo: las dos primeras secciones. */
export const headerLinks = { left: navigation[0], right: navigation[1] }

/** Avisos que rotan en la barra de arriba. La parte "highlight" va en lima. */
export const announcements = [
  { highlight: 'Cultivo propio', text: 'en Olegario Víctor Andrade, Misiones', to: '/nosotros' },
  { highlight: '5 % de descuento', text: 'pagando por transferencia', to: '/contacto#como-pagar' },
  { highlight: 'Envíos a todo el país', text: 'o retiro en Posadas', to: '/contacto' },
]
