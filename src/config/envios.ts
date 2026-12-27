/**
 * Pesos y cajas para cotizar y cargar los envíos de Correo Argentino. Es el único lugar donde se cargan.
 * Todo en gramos y centímetros. Al cambiar un número, el sitio y el servidor lo toman en el próximo build.
 *
 * Peso del paquete = peso de los productos + embalaje (base fija + porcentaje del peso de los productos).
 * La caja se elige sola: la primera cuyo peso máximo alcanza para el paquete.
 */
import type { FormatId } from '@/types/catalog'

export const envios = {
  /** Peso de un envase lleno según el formato. Un producto puede tener el suyo con shippingGrams. */
  pesoPorEnvase: {
    comprimidos: 75,
    capsulas: 75,
    pack: 75, // los packs se arman con potes de comprimidos o cápsulas
    tintura: 170, // 125 ml más el frasco
    polvo: 1100, // paquete de 1 kg
    hoja: 130,
    cosmetica: 150,
    mascotas: 300,
  } satisfies Record<FormatId, number>,

  embalaje: {
    base: 200,
    porcentaje: 0.1, // 10 kg de polvo llevan unos 1,3 kg de embalaje
  },

  /** De la más chica a la más grande. Medidas aproximadas de cajas de correo. */
  cajas: [
    { nombre: 'chica', hastaGramos: 1000, alto: 10, ancho: 15, largo: 20 },
    { nombre: 'mediana', hastaGramos: 3000, alto: 15, ancho: 20, largo: 30 },
    { nombre: 'grande', hastaGramos: 8000, alto: 20, ancho: 30, largo: 40 },
    { nombre: 'extra', hastaGramos: 25000, alto: 30, ancho: 40, largo: 50 },
  ],
}
