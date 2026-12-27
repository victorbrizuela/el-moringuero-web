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
  /** Link a la tienda de Mercado Libre. Mientras esté vacío se usa una búsqueda de la marca (ver mercadoLibreLink). */
  mercadoLibreUrl: 'https://www.mercadolibre.com.ar/pagina/elmoringuero2048',
  deliveryArea: '',
  pickupPoint: '',
  paymentMethods: ['Mercado Pago', 'transferencia', 'efectivo al retirar'],

  /**
   * Cobro. Mercado Pago: un link de pago por producto (se crean en la cuenta de Mercado Pago
   * y se pegan acá con el slug del producto). Nunca poner claves, tokens ni datos bancarios acá:
   * este archivo es público. Los datos de la cuenta para transferir viven en variables de entorno
   * de Vercel y se piden recién al elegir ese pago (ver api/datos-transferencia.js).
   */
  payment: {
    /**
     * Precio de prueba: con un número, todo lo que tiene precio se vende a ese valor (para probar compras reales).
     * null = precios reales. Los precios reales no se tocan: siguen en src/data.
     */
    testPrice: 1 as number | null,
    transferDiscount: 0.05,
    mercadoPagoLinks: {} as Record<string, string>,
  },

  /**
   * Data Fiscal (Formulario 960/D de ARCA): el link del código QR que da ARCA al generar el formulario,
   * algo como https://qr.afip.gob.ar/?qr=... Los sitios que venden tienen que mostrar el logo en la página principal.
   */
  dataFiscalUrl: '',

  /** Muestra las marcas "a confirmar". Pasar a false antes de publicar. */
  showPending: true,
} as const

export const legalNotice =
  'Suplementos dietarios. No son medicamentos. Suplementan dietas insuficientes. Consulte a su médico y/o farmacéutico. No usar en embarazo o lactancia sin indicación médica.'

/** Link a Mercado Libre: el de la tienda si está cargado; si no, una búsqueda de la marca en Mercado Libre (provisorio). */
export const mercadoLibreLink = site.mercadoLibreUrl || 'https://listado.mercadolibre.com.ar/el-moringuero'
