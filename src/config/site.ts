/**
 * Datos de la marca y de contacto. Es el único lugar donde se cargan.
 * Un texto vacío se muestra en el sitio como "a confirmar" mientras showPending sea true.
 */
export const site = {
  name: 'El Moringuero',
  tagline: 'Moringa cultivada en Misiones',
  origin: 'Olegario Víctor Andrade, Misiones',
  rne: '14001431',

  /** Número con código de país, sin signos. Ejemplo: 5493764123456 */
  whatsapp: '',
  instagram: '',
  email: '',
  mercadoLibreUrl: '',
  deliveryArea: '',
  pickupPoint: '',
  paymentMethods: ['Mercado Pago', 'transferencia', 'efectivo al retirar'],

  /** Los precios cargados son de ejemplo. */
  examplePrices: true,

  /** Muestra las marcas "a confirmar". Pasar a false antes de publicar. */
  showPending: true,
} as const

export const legalNotice =
  'Suplementos dietarios. No son medicamentos. Suplementan dietas insuficientes. Consulte a su médico y/o farmacéutico. No usar en embarazo o lactancia sin indicación médica.'
