/**
 * Textos de Nosotros. Todo lo que dice esta página sale de lo publicado por Canal 12 Misiones
 * (2025 y 2026) y del capítulo de la tesis de Victor sobre el cultivo. Ver FUENTES-NOSOTROS.md.
 */

export const story: string[] = [
  'El Moringuero es una empresa familiar de Olegario Víctor Andrade, en el sur de Misiones. La moringa llegó a la zona desde Paraguay, donde se la conocía por su uso popular. Empezamos con unas pocas plantas y, con el apoyo del municipio, fuimos sumando superficie. Hoy las plantas crecen en tierra colorada, en el entorno de la selva misionera.',
  'Al principio vendíamos la hoja seca. Con los años agregamos el polvo, los comprimidos, las cápsulas, las tinturas y productos de cosmética, siempre a partir de la hoja que cultivamos. También vendemos el polvo por kilo a otras industrias y a emprendedores que trabajan con moringa.',
  'La moringa es el centro de lo que hacemos, pero la tienda creció más allá de ella. Hoy también elaboramos productos con otras plantas y con hongos, como la centella asiática, el reishi y la melena de león.',
  'Enviamos a Buenos Aires y al resto del país.',
]

export const farmFacts: { value: string; label: string; short: string }[] = [
  { value: '2 lotes', short: 'en Andrade y Colonia Alemana', label: 'Uno en Olegario Víctor Andrade y otro en Colonia Alemana, a pocos kilómetros.' },
  { value: 'Casi 1 ha', short: 'de moringa cultivada', label: 'Entre los dos lotes, con las plantas a unos 70 centímetros entre sí.' },
  { value: '5 a 8 cortes', short: 'por año, de octubre a junio', label: 'Por año, de octubre a junio. En invierno la planta descansa.' },
]

export const press: { outlet: string; date: string; title: string; url: string }[] = [
  {
    outlet: 'Canal 12 Misiones',
    date: 'Octubre 2026',
    title: 'Así trabaja el establecimiento misionero que lidera la producción nacional de moringa',
    url: 'https://www.canal12misiones.com/noticias-de-misiones/agro/el-moringuero-lidera-la-produccion-nacional-de-moringa',
  },
  {
    outlet: 'Canal 12 Misiones',
    date: 'Marzo 2025',
    title: 'En Andrade producen moringa para transformarla en carbón activado',
    url: 'https://www.canal12misiones.com/noticias-de-misiones/agro/andrade-moringa-carbon-activado',
  },
]
