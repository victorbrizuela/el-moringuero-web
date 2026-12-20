/**
 * Textos de Nosotros. Todo lo que dice esta página sale de lo publicado por Canal 12 Misiones
 * (2025 y 2026) y del capítulo de la tesis de Victor sobre el cultivo. Ver FUENTES-NOSOTROS.md.
 */

export const story: string[] = [
  'El Moringuero es una empresa familiar de Olegario Víctor Andrade, en el sur de Misiones. La moringa llegó a la zona desde Paraguay, donde se la conocía por su uso popular. Empezamos con unas pocas plantas y, con el apoyo del municipio, fuimos sumando superficie. Hoy las plantas crecen en tierra colorada, en el entorno de la selva misionera.',
  'Al principio vendíamos la hoja seca. Con los años agregamos el polvo, los comprimidos, las cápsulas, las tinturas y productos de cosmética, siempre a partir de la hoja que cultivamos. También vendemos el polvo por kilo a otras industrias y a emprendedores que trabajan con moringa.',
  'La moringa sigue siendo el centro de nuestro trabajo. Con el tiempo sumamos fórmulas con otras plantas y con hongos, como la centella asiática, el reishi y la melena de león.',
  'Hoy enviamos nuestros productos a todo el país.',
]

export const farmFacts: { value: string; label: string; short: string }[] = [
  { value: '2 lotes', short: 'en Andrade y Colonia Alemana', label: 'Uno en Olegario Víctor Andrade y otro en Colonia Alemana, a pocos kilómetros.' },
  { value: 'Casi 1 ha', short: 'de moringa cultivada', label: 'Entre los dos lotes, con las plantas a unos 70 centímetros entre sí.' },
  { value: '5 a 8 cortes', short: 'por año, de octubre a junio', label: 'Por año, de octubre a junio. En invierno la planta descansa.' },
]

/** Notas de prensa verificadas (cada una abierta en el sitio del medio), de la más nueva a la más vieja. */
export const press: { outlet: string; date: string; title: string; url: string }[] = [
  {
    outlet: 'Canal 12 Misiones',
    date: 'Octubre 2026',
    title: 'Así trabaja el establecimiento misionero que lidera la producción nacional de moringa',
    url: 'https://www.canal12misiones.com/noticias-de-misiones/agro/el-moringuero-lidera-la-produccion-nacional-de-moringa',
  },
  {
    outlet: 'UBA Noticias',
    date: 'Septiembre 2026',
    title: 'Cómo los residuos pueden ayudar a limpiar el agua',
    url: 'https://www.uba.ar/ubanoticias/noticias/1358',
  },
  {
    outlet: 'Canal 12 Misiones',
    date: 'Julio 2026',
    title: 'Batata yacón: desde Andrade crece el mercado del tubérculo con grandes propiedades nutricionales',
    url: 'https://www.canal12misiones.com/noticias-de-misiones/agro/conoce-la-batata-yacon-2',
  },
  {
    outlet: 'Canal 12 Misiones',
    date: 'Julio 2025',
    title: 'Valor agregado: producen suplementos y cosméticos a base de moringa',
    url: 'https://www.canal12misiones.com/noticias-de-misiones/agro/cosmeticos-a-base-de-moringa',
  },
  {
    outlet: 'Canal 12 Misiones',
    date: 'Julio 2025',
    title: 'Conocé la batata yacón, un producto nutritivo y medicinal cosechado en la tierra colorada',
    url: 'https://www.canal12misiones.com/noticias-de-misiones/agro/conoce-la-batata-yacon',
  },
  {
    outlet: 'Canal 12 Misiones',
    date: 'Marzo 2025',
    title: 'En Andrade producen moringa para transformarla en carbón activado',
    url: 'https://www.canal12misiones.com/noticias-de-misiones/agro/andrade-moringa-carbon-activado',
  },
  {
    outlet: 'El Territorio',
    date: 'Marzo 2025',
    title: 'Yacón, batata nutritiva con potencial medicinal, también se da en Misiones',
    url: 'https://www.elterritorio.com.ar/noticias/2025/03/08/849695-yacon-batata-nutritiva-con-potencial-medicinal-tambien-se-da-en-misiones',
  },
  {
    outlet: 'El Territorio',
    date: 'Octubre 2024',
    title: 'Moringa: más proyectos industriales avivan interés',
    url: 'https://www.elterritorio.com.ar/noticias/2024/10/26/839637-moringa-mas-proyectos-industriales-avivan-interes',
  },
  {
    outlet: 'El Territorio',
    date: 'Julio 2022',
    title: 'Con moringa generan productos pedidos desde todo el país',
    url: 'https://www.elterritorio.com.ar/noticias/2022/07/18/755124-con-moringa-generan-productos-pedidos-desde-todo-el-pais',
  },
  {
    outlet: 'Primera Edición',
    date: 'Octubre 2016',
    title: 'Los beneficios de tener una huerta en el patio',
    url: 'https://www.primeraedicion.com.ar/nota/231080/los-beneficios-de-tener-una-huerta-en-el-patio/',
  },
]

/** Las dos notas que van en la portada: las más nuevas sobre moringa. */
export const pressHome = press.filter((n) => !/yac[oó]n/i.test(n.title)).slice(0, 2)
