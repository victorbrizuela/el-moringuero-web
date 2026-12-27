// Qué aporta cada ingrediente. Cada punto tiene que estar respaldado por la fuente que lo acompaña.
// Regla: se puede decir "ayuda a", "contribuye a", "acompaña"; no se dice que cura ni que trata enfermedades.
// Las fuentes completas, con el pasaje citado y las observaciones de dosis, están en FUENTES-INGREDIENTES.md.
import type { Ingredient, IngredientId, IngredientSource } from '@/types/ingredients'

const fuentes = {
  moringaRevision: {
    label: 'Vergara-Jiménez y otros, Antioxidants, 2017',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5745501/',
    quote: '',
  },
  emaCurcuma: {
    label: 'Agencia Europea de Medicamentos, monografía de Curcuma longa',
    url: 'https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-curcuma-longa-l-rhizoma-revision-1_en.pdf',
    quote: 'relief of digestive disturbances, such as feelings of fullness, slow digestion and flatulence',
  },
  piperina: {
    label: 'Shoba y otros, Planta Medica, 1998',
    url: 'https://pubmed.ncbi.nlm.nih.gov/9619120/',
    quote:
      'in humans after a dose of 2 g curcumin alone, serum levels were either undetectable or very low. Concomitant administration of piperine 20 mg produced much higher concentrations from 0.25 to 1 h post drug',
  },
  emaJengibre: {
    label: 'Agencia Europea de Medicamentos, monografía de Zingiber officinale',
    url: 'https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-zingiber-officinale-roscoe-rhizoma-revision-1_en.pdf',
    quote: '',
  },
  ue432: {
    label: 'Reglamento (UE) 432/2012, declaraciones autorizadas',
    url: 'https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32012R0432',
    quote: '',
  },
  emaTeVerde: {
    label: 'Agencia Europea de Medicamentos, monografía de Camellia sinensis',
    url: 'https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-camellia-sinensis-l-kuntze-non-fermentatum-folium_en.pdf',
    quote: 'Traditional herbal medicinal product for relief of fatigue and sensation of weakness.',
  },
  emaOrtiga: {
    label: 'Agencia Europea de Medicamentos, monografía de Urtica dioica (hoja)',
    url: 'https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-urtica-dioica-l-urtica-urens-l-folium_en.pdf',
    quote: '',
  },
} satisfies Record<string, IngredientSource>

const con = (base: IngredientSource, quote: string): IngredientSource => ({ ...base, quote })

export const ingredients: Record<IngredientId, Ingredient> = {
  moringa: {
    id: 'moringa',
    name: 'Hoja de moringa',
    detail: 'Moringa oleifera',
    image: 'img/ingredientes/moringa.webp',
    question: '¿Por qué la hoja de moringa?',
    intro: 'La hoja de un árbol que cultivamos, cosechamos y secamos nosotros en Misiones.',
    points: [
      {
        title: 'Muchos nutrientes en una sola hoja',
        text: 'La hoja de moringa reúne vitaminas, ácidos fenólicos y flavonoides. Entre los flavonoides se destacan la quercetina y el kaempferol.',
        source: con(
          fuentes.moringaRevision,
          'numerous bioactive components, including vitamins, phenolic acids, flavonoids, isothiocyanates, tannins and saponins […] The main flavonoids found in MO leaves are myrecytin, quercetin and kaempferol',
        ),
      },
      {
        title: 'Suma antioxidantes de origen vegetal',
        text: 'Los compuestos fenólicos de la hoja, como la quercetina, actúan como antioxidantes. Una forma simple de incorporarlos a la alimentación diaria.',
        source: con(
          fuentes.moringaRevision,
          'Quercetin is a strong antioxidant […] Phenolic compounds are known to act as primary antioxidants',
        ),
      },
    ],
  },
  curcuma: {
    id: 'curcuma',
    name: 'Cúrcuma',
    detail: 'Raíz de Curcuma longa',
    image: 'img/ingredientes/curcuma.webp',
    question: '¿Por qué la cúrcuma?',
    intro: 'La raíz que le da el color dorado a la mezcla.',
    points: [
      {
        title: 'Acompaña la digestión',
        text: 'Se usa tradicionalmente para aliviar molestias digestivas leves, como la sensación de pesadez, la digestión lenta y los gases.',
        source: fuentes.emaCurcuma,
      },
      {
        title: 'Rinde más junto con la pimienta negra',
        text: 'La curcumina sola se absorbe poco. En un estudio con personas, tomarla con piperina, el compuesto de la pimienta negra, hizo que llegara mucha más curcumina a la sangre.',
        source: fuentes.piperina,
      },
      {
        title: 'Acompaña a las articulaciones',
        text: 'En varios ensayos con personas con dolor articular, el extracto de cúrcuma ayudó a reducir el dolor y las molestias ligadas a la inflamación.',
        source: {
          label: 'Daily, Yang y Park, Journal of Medicinal Food, 2016',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5003001/',
          quote: 'turmeric extract can reduce arthritis symptoms (mainly pain and inflammation-related symptoms) / these RCTs provide scientific evidence that supports the efficacy of turmeric extract (about 1000 mg/day of curcumin)',
        },
      },
    ],
  },
  pimienta: {
    id: 'pimienta',
    name: 'Pimienta negra',
    detail: 'Granos de Piper nigrum',
    image: 'img/ingredientes/pimienta.webp',
    question: '¿Por qué la pimienta negra?',
    intro: 'Está en la mezcla por la piperina, el compuesto que le da el picor.',
    points: [
      {
        title: 'Ayuda a aprovechar la cúrcuma',
        text: 'La piperina hace que el cuerpo absorba mucha más curcumina. Por eso las juntamos en la misma toma.',
        source: fuentes.piperina,
      },
    ],
  },
  jengibre: {
    id: 'jengibre',
    name: 'Jengibre',
    detail: 'Raíz de Zingiber officinale',
    image: 'img/ingredientes/jengibre.webp',
    question: '¿Por qué el jengibre?',
    intro: 'Una raíz de sabor fuerte y picante.',
    points: [
      {
        title: 'Ayuda con las náuseas de los viajes',
        text: 'Puede ayudar con las náuseas del mareo en los viajes, un uso del jengibre que está bien documentado.',
        source: con(fuentes.emaJengibre, 'Herbal medicinal product for the prevention of nausea and vomiting in motion sickness.'),
      },
      {
        title: 'Acompaña la digestión',
        text: 'Se usa tradicionalmente para aliviar molestias digestivas leves, como la hinchazón y los gases.',
        source: con(
          fuentes.emaJengibre,
          'Traditional herbal medicinal product for symptomatic treatment of mild, spasmodic gastrointestinal complaints including bloating and flatulence.',
        ),
      },
      {
        title: 'Alivia dolores leves de las articulaciones',
        text: 'También se usa tradicionalmente para aliviar dolores articulares leves.',
        source: con(fuentes.emaJengibre, 'Traditional herbal medicinal product used for relief of minor articular pain.'),
      },
    ],
  },
  'vitamina-c': {
    id: 'vitamina-c',
    name: 'Vitamina C',
    detail: 'Ácido ascórbico',
    symbol: 'C',
    image: 'img/ingredientes/vitamina-c.webp',
    question: '¿Por qué la vitamina C?',
    intro: 'Va en una cantidad medida en cada toma.',
    points: [
      {
        title: 'Contribuye a las defensas',
        text: 'La vitamina C contribuye al funcionamiento normal del sistema inmunitario.',
        source: con(fuentes.ue432, 'Vitamin C contributes to the normal function of the immune system'),
      },
      {
        title: 'Ayuda a reducir el cansancio',
        text: 'Contribuye a disminuir el cansancio y la fatiga.',
        source: con(fuentes.ue432, 'Vitamin C contributes to the reduction of tiredness and fatigue'),
      },
      {
        title: 'Piel, encías y huesos',
        text: 'Contribuye a la formación normal de colágeno, que hace falta para el buen estado de la piel, las encías y los huesos.',
        source: con(
          fuentes.ue432,
          'Vitamin C contributes to normal collagen formation for the normal function of skin / gums / bones',
        ),
      },
    ],
  },
  magnesio: {
    id: 'magnesio',
    name: 'Magnesio',
    detail: 'Mineral',
    symbol: 'Mg',
    image: 'img/ingredientes/magnesio.webp',
    question: '¿Por qué el magnesio?',
    intro: 'Un mineral que el cuerpo usa todos los días.',
    points: [
      {
        title: 'Ayuda a reducir el cansancio',
        text: 'El magnesio contribuye a disminuir el cansancio y la fatiga.',
        source: con(fuentes.ue432, 'Magnesium contributes to a reduction of tiredness and fatigue'),
      },
      {
        title: 'Músculos y nervios',
        text: 'Contribuye al funcionamiento normal de los músculos y del sistema nervioso.',
        source: con(
          fuentes.ue432,
          'Magnesium contributes to normal muscle function / Magnesium contributes to normal functioning of the nervous system',
        ),
      },
      {
        title: 'Huesos y dientes',
        text: 'Contribuye a mantener los huesos y los dientes en condiciones normales.',
        source: con(
          fuentes.ue432,
          'Magnesium contributes to the maintenance of normal bones / Magnesium contributes to the maintenance of normal teeth',
        ),
      },
    ],
  },
  zinc: {
    id: 'zinc',
    name: 'Zinc',
    detail: 'Mineral',
    symbol: 'Zn',
    image: 'img/ingredientes/zinc.webp',
    question: '¿Por qué el zinc?',
    intro: 'Un mineral que el cuerpo usa todos los días, en poca cantidad.',
    points: [
      {
        title: 'Contribuye a las defensas',
        text: 'El zinc contribuye al funcionamiento normal del sistema inmunitario.',
        source: con(fuentes.ue432, 'Zinc contributes to the normal function of the immune system'),
      },
      {
        title: 'Piel, pelo y uñas',
        text: 'Contribuye a mantener la piel, el pelo y las uñas en condiciones normales.',
        source: con(
          fuentes.ue432,
          'Zinc contributes to the maintenance of normal skin / normal hair / normal nails',
        ),
      },
      {
        title: 'Protege las células',
        text: 'Contribuye a proteger las células frente al daño oxidativo.',
        source: con(fuentes.ue432, 'Zinc contributes to the protection of cells from oxidative stress'),
      },
    ],
  },
  'te-verde': {
    id: 'te-verde',
    name: 'Té verde',
    detail: 'Hoja de Camellia sinensis sin fermentar',
    image: 'img/ingredientes/te-verde.webp',
    question: '¿Por qué el té verde?',
    intro: 'La misma hoja del té, sin fermentar.',
    points: [
      {
        title: 'Ayuda con el cansancio',
        text: 'Se usa tradicionalmente para aliviar el cansancio y la sensación de debilidad.',
        source: fuentes.emaTeVerde,
      },
    ],
  },
  ibiscus: {
    id: 'ibiscus',
    name: 'Flor de hibiscus',
    detail: 'Hibiscus sabdariffa',
    image: 'img/ingredientes/ibiscus.webp',
    question: '¿Por qué el hibiscus?',
    intro: 'También se la conoce como rosella o flor de Jamaica. Sus flores secas dan una infusión roja y algo ácida.',
    points: [],
  },
  centella: {
    id: 'centella',
    name: 'Centella asiática',
    detail: 'Centella asiatica',
    image: 'img/ingredientes/centella.webp',
    question: '¿Qué es la centella asiática?',
    intro: 'Una planta rastrera de hojas chicas en forma de abanico, que crece en lugares húmedos. En la India se usa hace miles de años en la medicina ayurvédica.',
    points: [],
  },
  reishi: {
    id: 'reishi',
    name: 'Reishi',
    detail: 'Ganoderma lucidum',
    image: 'img/ingredientes/reishi.webp',
    question: '¿Qué es el reishi?',
    intro: 'Un hongo de textura leñosa, con el sombrero rojizo y brillante. En China se lo llama lingzhi y se usa en la medicina tradicional desde hace más de 2000 años.',
    points: [],
  },
  melena: {
    id: 'melena',
    name: 'Melena de león',
    detail: 'Hericium erinaceus',
    image: 'img/ingredientes/melena.webp',
    question: '¿Qué es la melena de león?',
    intro: 'Un hongo comestible, blanco y de aspecto peludo, nativo de América del Norte, Europa y Asia. Tiene una larga tradición en la medicina china.',
    points: [],
  },
  'vitamina-b6': {
    id: 'vitamina-b6',
    name: 'Vitamina B6',
    image: 'img/ingredientes/vitamina-b6.webp',
    detail: 'Piridoxina',
    symbol: 'B6',
    question: '¿Para qué sirve la vitamina B6?',
    intro: 'Una vitamina del grupo B que el cuerpo usa todos los días y no puede guardar, así que hay que sumarla con la alimentación.',
    points: [
      { title: 'Menos cansancio', text: 'La vitamina B6 contribuye a disminuir el cansancio y la fatiga.', source: con(fuentes.ue432, 'Vitamin B6 contributes to the reduction of tiredness and fatigue') },
    ],
  },
  graviola: {
    id: 'graviola',
    name: 'Graviola',
    detail: 'Annona muricata',
    image: 'img/ingredientes/graviola.webp',
    question: '¿Qué es la graviola?',
    intro: 'Un árbol tropical de América, de fruto grande y verde con espinas blandas. También se la conoce como guanábana.',
    points: [],
  },
  carqueja: {
    id: 'carqueja',
    name: 'Carqueja',
    detail: 'Baccharis trimera',
    question: '¿Qué es la carqueja?',
    intro: 'Una planta de tallos alados que crece en el sur de Sudamérica. En Argentina es de las hierbas más usadas en infusiones y en el mate.',
    points: [],
  },
  frambuesa: {
    id: 'frambuesa',
    name: 'Frambuesa',
    detail: 'Rubus idaeus',
    image: 'img/ingredientes/frambuesa.webp',
    question: '¿Qué es la frambuesa?',
    intro: 'Un arbusto de hojas dentadas y frutos rojos, de la misma familia que la rosa.',
    points: [],
  },
  pasionaria: {
    id: 'pasionaria',
    name: 'Pasionaria',
    detail: 'Passiflora',
    image: 'img/ingredientes/pasionaria.webp',
    question: '¿Qué es la pasionaria?',
    intro: 'Una enredadera de flores grandes y vistosas, la planta del mburucuyá. Crece en el norte argentino y en el Litoral.',
    points: [],
  },
  yacon: {
    id: 'yacon',
    name: 'Yacón',
    detail: 'Smallanthus sonchifolius',
    question: '¿Qué es el yacón?',
    intro: 'Una raíz de origen andino, jugosa y de sabor dulce. También se cultiva en Misiones.',
    points: [],
  },
  ortiga: {
    id: 'ortiga',
    name: 'Ortiga',
    detail: 'Hoja de Urtica dioica',
    image: 'img/ingredientes/ortiga.webp',
    question: '¿Qué es la ortiga?',
    intro: 'Una planta de hojas dentadas que se usa desde hace siglos en infusiones y en la cocina.',
    points: [
      {
        title: 'Acompaña a las articulaciones',
        text: 'La hoja de ortiga se usa tradicionalmente para aliviar molestias articulares leves.',
        source: con(fuentes.emaOrtiga, 'Traditional herbal medicinal product for relief of minor articular pain.'),
      },
      {
        title: 'Diurético suave',
        text: 'Se usa tradicionalmente para aumentar la cantidad de orina y ayudar a limpiar las vías urinarias.',
        source: con(fuentes.emaOrtiga, 'Traditional herbal medicinal product to increase the amount of urine to achieve flushing of the urinary tract'),
      },
    ],
  },
}

export const getIngredient = (id: IngredientId) => ingredients[id]
