/** Secciones del sitio: en compu van en la barra de arriba; en celular, en el menú de tres rayas, en el mismo orden. */
export const navigation = [
  { to: '/tienda', label: 'Tienda' },
  { to: '/moringa', label: 'La moringa' },
  { to: '/ingredientes', label: 'Ingredientes' },
  { to: '/recetas', label: 'Recetas' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

/** Avisos que rotan en la barra de arriba. La parte "highlight" va en lima. */
export const announcements = [
  { highlight: 'Cultivo propio', text: 'en Olegario Víctor Andrade, Misiones', to: '/nosotros' },
  { highlight: '5 % de descuento', text: 'pagando por transferencia', to: '/contacto#como-pagar' },
  { highlight: 'Envíos a todo el país', text: 'o retiro en Posadas', to: '/contacto' },
]
