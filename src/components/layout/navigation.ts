/** Enlaces del encabezado, a los costados del logo. */
export const headerLinks = {
  left: { to: '/tienda', label: 'Tienda' },
  right: { to: '/aprende', label: 'Conocé la moringa' },
}

/** Secciones del menú principal (el que abre el botón de tres rayas). */
export const navigation = [
  { to: '/tienda', label: 'Productos' },
  { to: '/aprende', label: 'Aprendé' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

/** Avisos que rotan en la barra de arriba. La parte "highlight" va en lima. */
export const announcements = [
  { highlight: 'Cultivo propio', text: 'en Olegario Víctor Andrade, Misiones', to: '/nosotros' },
  { highlight: 'Transferencia con 5 % off', text: 'en todos los productos', to: '/tienda' },
  { highlight: 'Retiro en Posadas', text: 'o envío a todo el país por Mercado Libre', to: '/contacto' },
]
