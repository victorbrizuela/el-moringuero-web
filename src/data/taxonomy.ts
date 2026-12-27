import type { Need, Format, Line } from '@/types/catalog'

/** Las líneas de la tienda. La moringa va primero: es el centro de la marca. */
export const lines: Line[] = [
  { id: 'moringa', name: 'Moringa', description: 'La hoja de nuestro campo, sola o combinada con otras plantas, vitaminas y minerales.', image: 'img/ingredientes/moringa.webp' },
  { id: 'otras', name: 'Otras fórmulas', description: 'Fórmulas con otras plantas, vitaminas y minerales.', image: 'img/ingredientes/centella.webp' },
  { id: 'hongos', name: 'Hongos adaptógenos', description: 'Reishi y melena de león en comprimidos, con vitamina B6.', image: 'img/ingredientes/melena.webp' },
]

export const needs: Need[] = [
  {
    id: "energia",
    name: "Energía y defensas",
    description: "Hoja de moringa y vitamina C para todos los días."
  },
  {
    id: "digestion",
    name: "Digestión y articulaciones",
    description: "Cúrcuma con pimienta negra, jengibre y moringa."
  },
  {
    id: "descanso",
    name: "Descanso y músculos",
    description: "Magnesio en cápsulas y en comprimidos."
  },
  {
    id: "cocinar",
    name: "Para cocinar",
    description: "Polvo y moringa triturada para batidos, comidas y mate."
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
