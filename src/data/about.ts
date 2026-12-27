/**
 * Textos de Nosotros. La historia la contó Victor (27/12/2026); el resto sale de lo publicado por
 * Canal 12 Misiones (2025 y 2026) y del capítulo de la tesis de Victor sobre el cultivo. Ver FUENTES-NOSOTROS.md.
 */

export const story: string[] = [
  'El Moringuero nació en Posadas hace más de quince años, de la mano de Carlos Brizuela. Empezó vendiendo plantas de moringa en las ferias francas de la ciudad y, poco después, la hoja seca.',
  'Hoy la moringa crece en nuestros dos predios de producción en Olegario Víctor Andrade, sobre tierra colorada y en el entorno de la selva misionera. Ahí la cosechamos, la secamos de manera natural y elaboramos cada producto.',
  'A la hoja seca se sumaron el polvo, los comprimidos y las cápsulas, y más tarde fórmulas con otras plantas, tinturas madre y hongos adaptógenos. También abastecemos de moringa en polvo a industrias y emprendedores de todo el país.',
]

/** Notas de prensa verificadas (cada una abierta en el sitio del medio), de la más nueva a la más vieja. */
/**
 * Logo de cada medio, en un solo color (vectorizado desde el encabezado de su sitio).
 * ratio es ancho sobre alto, para que todos ocupen más o menos la misma superficie. scale agranda un logo con mucho detalle fino.
 */
export const outlets: Record<string, { logo: string; ratio: number; scale?: number }> = {
  'Canal 12 Misiones': { logo: 'img/medios/canal12.svg', ratio: 2.94 },
  'El Territorio': { logo: 'img/medios/el-territorio.svg', ratio: 8.22 },
  'Primera Edición': { logo: 'img/medios/primera-edicion.svg', ratio: 4.49, scale: 1.4 },
  'UBA Noticias': { logo: 'img/medios/uba-noticias.svg', ratio: 10.09 },
}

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

