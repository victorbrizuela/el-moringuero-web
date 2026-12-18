import type { Need, Format } from '@/types/catalog'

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
    description: "Polvo y hoja triturada para batidos, comidas y mate."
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
    name: "Hoja triturada"
  },
  {
    id: "tintura",
    name: "Tintura"
  },
  {
    id: "pack",
    name: "Packs"
  }
]
