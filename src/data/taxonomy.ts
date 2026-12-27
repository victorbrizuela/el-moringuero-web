import type { Need, Format, Line } from '@/types/catalog'

/** Las líneas de la tienda. La moringa va primero: es el centro de la marca. */
export const lines: Line[] = [
  { id: 'moringa', name: 'Moringa', description: 'La hoja de nuestro cultivo, pura o como base de cada fórmula.', image: 'img/ingredientes/moringa.webp' },
  { id: 'otras', name: 'Otras fórmulas', description: 'Hibiscus, citrato de magnesio, centella y tinturas madre.', image: 'img/ingredientes/centella.webp' },
  { id: 'hongos', name: 'Hongos adaptógenos', description: 'Reishi y melena de león en comprimidos, con vitamina B6.', image: 'img/ingredientes/melena.webp' },
]

export const needs: Need[] = [
  {
    id: "energia",
    name: "Energía y defensas",
    description: "Moringa pura o con vitamina C, para acompañar el ritmo de todos los días."
  },
  {
    id: "digestion",
    name: "Digestión y articulaciones",
    description: "Cúrcuma, jengibre y pimienta negra sobre una base de moringa."
  },
  {
    id: "descanso",
    name: "Descanso y músculos",
    description: "Magnesio, que contribuye a reducir el cansancio y al funcionamiento normal de los músculos."
  },
  {
    id: "cocinar",
    name: "Para cocinar",
    description: "Hoja en polvo y triturada para batidos, comidas y el mate."
  }
]

export const formats: Format[] = [
  {
    id: "comprimidos",
    name: "Comprimidos"
  },
  {
    id: "capsulas",
    name: "Cápsulas"
  },
  {
    id: "polvo",
    name: "Polvo"
  },
  {
    id: "hoja",
    name: "Triturada"
  },
  {
    id: "tintura",
    name: "Tintura"
  },
  {
    id: "cosmetica",
    name: "Cosmética"
  },
  {
    id: "mascotas",
    name: "Mascotas"
  },
  {
    id: "pack",
    name: "Packs"
  }
]
