// Generado a partir del catálogo anterior. Desde ahora se edita a mano acá.
// Un texto vacío ("") o un número en null se muestra en el sitio como "a confirmar".
import type { Product } from '@/types/catalog'
import { combosX2 } from './combos'
import { nuevos } from './nuevos'

/** Productos sueltos, de a un envase. Los packs x2 se arman solos a partir de estos (ver combos.ts). */
const individuales: Product[] = [
  {
    slug: "moringa-400",
    name: "Moringa 400 mg",
    summary: "Hoja de moringa pura en comprimidos. Sin excipientes ni aditivos.",
    presentation: "90 comprimidos de 400 mg",
    format: "comprimidos",
    needs: [
      "energia"
    ],
    price: null,
    availability: "available",
    featured: true,
    images: [
      "img/productos/moringa-400-1.webp",
      "img/productos/moringa-400-escena.webp"
    ],
    unit: "comprimido",
    containers: { count: 1, units: 90, name: "pote" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 comprimidos, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "moringa"
    ],
    composition: [
      {
        ingredient: "Hoja de Moringa oleifera",
        perUnit: "400 mg",
        perServing: "800 mg",
        perDay: "800 mg"
      }
    ],
    servingText: "Porción de 2 comprimidos",
    compositionNotes: "Sin excipientes ni aditivos. Sin lactosa. Apto vegano.",
    howToTake: "2 a 3 comprimidos por día, con agua. Se puede tomar en ayunas o con las comidas, de forma continua.",
    forWhom: [
      "Tomar moringa todos los días, sin sabor.",
      "Quienes prefieren comprimidos al polvo.",
      "Un aporte vegetal de vitaminas y minerales."
    ],
    faq: [
      {
        q: "¿Tiene sabor?",
        a: "No. Se toman con agua y no dejan gusto."
      },
      {
        q: "¿Es apto para veganos?",
        a: "Sí. Es apto vegano y no tiene lactosa."
      },
      {
        q: "¿Se puede tomar con otros suplementos?",
        a: "Sí, se puede combinar con el resto de nuestros productos."
      }
    ],
    related: [
      "pack-3-meses",
      "combo-3-meses",
      "moringa-vitc-comprimidos"
    ],
    pending: [
      "Precio del pote solo (Victor dio de ejemplo 13.000 a 14.000)."
    ]
  },
  {
    slug: "golden-mix-capsulas",
    name: "Golden Mix",
    summary: "Cúrcuma, jengibre, pimienta negra y vitamina C, sobre una base de moringa.",
    presentation: "90 cápsulas de 220 mg",
    format: "capsulas",
    needs: [
      "digestion"
    ],
    price: null,
    availability: "available",
    featured: true,
    images: [
      "img/productos/golden-mix-capsulas-2.webp",
      "img/productos/golden-mix-capsulas-escena.webp"
    ],
    unit: "cápsula",
    containers: { count: 1, units: 90, name: "pote" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 cápsulas, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "curcuma",
      "jengibre",
      "moringa",
      "pimienta",
      "vitamina-c"
    ],
    composition: [
      {
        ingredient: "Cúrcuma (Curcuma longa)",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Jengibre",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Hoja de Moringa oleifera",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Pimienta negra",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Vitamina C",
        perUnit: "16 mg",
        perServing: "32 a 48 mg",
        perDay: "32 a 48 mg"
      }
    ],
    servingText: "Porción de 2 a 3 cápsulas (440 a 660 mg)",
    compositionNotes: "",
    howToTake: "2 a 3 cápsulas por día, 30 minutos antes o después de las comidas, con agua, infusión o jugo.",
    forWhom: [
      "Cúrcuma y pimienta negra en una sola cápsula.",
      "Acompañar la digestión.",
      "Cápsulas sin sabor."
    ],
    faq: [
      {
        q: "¿Ayuda con la inflamación?",
        a: "Puede ayudar. En estudios con personas con dolor articular, la cúrcuma ayudó a reducir el dolor y las molestias ligadas a la inflamación. El jengibre, además, se usa tradicionalmente para aliviar dolores articulares leves."
      }
    ],
    related: [
      "curcuma-plus",
      "combo-3-meses",
      "golden-mix-comprimidos"
    ],
    pending: [
      "Precio del pote solo.",
      "Miligramos de cúrcuma, jengibre, moringa y pimienta por cápsula (la vitamina C por cápsula sale de 48 mg ÷ 3)."
    ]
  },
  {
    slug: "moringa-vitc-comprimidos",
    name: "Moringa + Vitamina C",
    summary: "Hoja de moringa y vitamina C en un mismo comprimido.",
    presentation: "90 comprimidos de 400 mg",
    format: "comprimidos",
    needs: [
      "energia"
    ],
    price: null,
    availability: "available",
    featured: true,
    images: [
      "img/productos/moringa-vitc-comprimidos-1.webp",
      "img/productos/moringa-vitc-comprimidos-escena.webp"
    ],
    unit: "comprimido",
    containers: { count: 1, units: 90, name: "pote" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 comprimidos, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "moringa",
      "vitamina-c"
    ],
    composition: [
      {
        ingredient: "Hoja de Moringa oleifera",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Vitamina C",
        perUnit: "",
        perServing: "",
        perDay: ""
      }
    ],
    servingText: "Porción de 2 comprimidos (800 mg)",
    compositionNotes: "Apto vegano.",
    howToTake: "2 a 3 comprimidos por día, con agua, en ayunas o con las comidas.",
    forWhom: [
      "Moringa y vitamina C en un solo comprimido.",
      "Acompañar las defensas.",
      "Fácil de llevar."
    ],
    faq: [
      {
        q: "¿En qué se diferencia de las cápsulas?",
        a: "Es la misma combinación. Los comprimidos son de 400 mg y las cápsulas de 220 mg. Los dos vienen en potes de 90."
      }
    ],
    related: [
      "moringa-vitc-capsulas",
      "moringa-400",
      "hibiscus-complex"
    ],
    pending: [
      "Precio del pote solo.",
      "Miligramos de moringa y de vitamina C por comprimido."
    ]
  },
  {
    slug: "moringa-vitc-capsulas",
    name: "Moringa + Vitamina C en cápsulas",
    summary: "Hoja de moringa y vitamina C, en cápsulas sin sabor.",
    presentation: "90 cápsulas de 220 mg",
    format: "capsulas",
    needs: [
      "energia"
    ],
    price: 14535,
    availability: "available",
    featured: false,
    images: [
      "img/productos/moringa-vitc-capsulas-1.webp",
      "img/productos/moringa-vitc-capsulas-escena.webp"
    ],
    unit: "cápsula",
    containers: { count: 1, units: 90, name: "pote" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 cápsulas, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "moringa",
      "vitamina-c"
    ],
    composition: [
      {
        ingredient: "Hoja de Moringa oleifera",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Vitamina C",
        perUnit: "",
        perServing: "",
        perDay: ""
      }
    ],
    servingText: "Porción de 3 cápsulas (660 mg)",
    compositionNotes: "Sin sabor.",
    howToTake: "2 a 3 cápsulas por día, con agua, en ayunas o con las comidas.",
    forWhom: [
      "Moringa y vitamina C, en cápsulas.",
      "Quienes prefieren cápsulas."
    ],
    faq: [
      {
        q: "¿Tiene sabor?",
        a: "No, las cápsulas no tienen sabor."
      }
    ],
    related: [
      "moringa-vitc-comprimidos",
      "moringa-400",
      "golden-mix-capsulas"
    ],
    pending: [
      "Miligramos de moringa y de vitamina C por cápsula."
    ]
  },
  {
    slug: "curcuma-plus",
    name: "Cúrcuma Plus",
    summary: "Cúrcuma con pimienta negra, moringa y vitamina C, en cápsulas.",
    presentation: "90 cápsulas de 220 mg",
    format: "capsulas",
    needs: [
      "digestion"
    ],
    price: 16055,
    availability: "available",
    featured: true,
    images: [
      "img/productos/curcuma-plus-1.webp",
      "img/productos/curcuma-plus-escena.webp"
    ],
    unit: "cápsula",
    containers: { count: 1, units: 90, name: "pote" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 cápsulas, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "curcuma",
      "pimienta",
      "moringa",
      "vitamina-c"
    ],
    composition: [
      {
        ingredient: "Cúrcuma (Curcuma longa)",
        perUnit: "68 mg",
        perServing: "136 mg",
        perDay: "136 mg"
      },
      {
        ingredient: "Pimienta negra",
        perUnit: "68 mg",
        perServing: "136 mg",
        perDay: "136 mg"
      },
      {
        ingredient: "Hoja de Moringa oleifera",
        perUnit: "68 mg",
        perServing: "136 mg",
        perDay: "136 mg"
      },
      {
        ingredient: "Vitamina C",
        perUnit: "16 mg",
        perServing: "32 mg",
        perDay: "32 mg"
      }
    ],
    servingText: "Porción de 2 cápsulas (440 mg)",
    compositionNotes: "",
    howToTake: "2 a 3 cápsulas por día, con un vaso de agua, preferentemente con las comidas.",
    forWhom: [
      "Uso diario.",
      "Cúrcuma con pimienta negra y moringa.",
      "Buen precio para todos los días."
    ],
    faq: [
      {
        q: "¿Cuánta cúrcuma aporta por día?",
        a: "136 mg tomando 2 cápsulas."
      },
      {
        q: "¿En qué se diferencia del Golden Mix?",
        a: "Cúrcuma Plus tiene cuatro ingredientes. Golden Mix suma jengibre."
      }
    ],
    related: [
      "golden-mix-capsulas",
      "moringa-400",
      "citrato-magnesio"
    ],
    pending: [
      "Los mg por cápsula están calculados como la mitad de los valores por porción de la auditoría."
    ]
  },
  {
    slug: "citrato-magnesio",
    name: "Citrato de Magnesio",
    summary: "Citrato de magnesio en cápsulas.",
    presentation: "90 cápsulas de 350 mg",
    format: "capsulas",
    needs: [
      "descanso"
    ],
    price: 13585,
    availability: "available",
    featured: true,
    images: [
      "img/productos/citrato-magnesio-1.webp",
      "img/productos/citrato-magnesio-escena.webp"
    ],
    unit: "cápsula",
    containers: { count: 1, units: 90, name: "pote" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 cápsulas, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "magnesio"
    ],
    composition: [
      {
        ingredient: "Citrato de magnesio",
        perUnit: "350 mg",
        perServing: "350 mg",
        perDay: "350 mg"
      }
    ],
    servingText: "Porción de 1 cápsula",
    compositionNotes: "",
    howToTake: "2 a 3 cápsulas por día con un vaso de agua. Muchas personas prefieren tomarlas a la noche.",
    forWhom: [
      "Quienes entrenan o tienen mucha actividad.",
      "Antes de dormir.",
      "Quienes prefieren cápsulas."
    ],
    faq: [
      {
        q: "¿Qué es el citrato de magnesio?",
        a: "Una sal orgánica de magnesio, unida al ácido cítrico."
      }
    ],
    related: [
      "moringa-magnesio",
      "moringa-400",
      "curcuma-plus"
    ],
    pending: []
  },
  {
    slug: "moringa-magnesio",
    name: "Magnesio natural con moringa",
    summary: "Magnesio y hoja de moringa, en comprimidos.",
    presentation: "90 comprimidos de 400 mg",
    format: "comprimidos",
    needs: [
      "descanso",
      "energia"
    ],
    price: 13585,
    availability: "available",
    featured: false,
    images: [
      "img/productos/moringa-magnesio-1.webp",
      "img/productos/moringa-magnesio-escena.webp"
    ],
    unit: "comprimido",
    containers: { count: 1, units: 90, name: "pote" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 comprimidos, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "magnesio",
      "moringa"
    ],
    composition: [
      {
        ingredient: "Hoja de Moringa oleifera",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Magnesio",
        perUnit: "",
        perServing: "",
        perDay: ""
      }
    ],
    servingText: "Porción de 1 comprimido",
    compositionNotes: "",
    howToTake: "2 a 3 comprimidos por día con un vaso de agua, en ayunas o con las comidas. Conviene empezar con 1 e ir subiendo.",
    forWhom: [
      "Magnesio y moringa en un solo comprimido.",
      "Quienes prefieren comprimidos."
    ],
    faq: [
    ],
    related: [
      "citrato-magnesio",
      "moringa-400",
      "moringa-vitc-comprimidos"
    ],
    pending: [
      "Miligramos de moringa y de magnesio por comprimido."
    ]
  },
  {
    slug: "hibiscus-complex",
    name: "Hibiscus Complex",
    summary: "Flor de hibiscus, té verde y zinc, en comprimidos.",
    presentation: "90 comprimidos de 450 mg",
    format: "comprimidos",
    needs: [
      "energia"
    ],
    price: 14448,
    availability: "available",
    featured: false,
    images: [
      "img/productos/hibiscus-1.webp",
      "img/productos/hibiscus-escena.webp"
    ],
    unit: "comprimido",
    containers: { count: 1, units: 90, name: "pote" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 comprimidos, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "ibiscus",
      "te-verde",
      "zinc"
    ],
    composition: [
      {
        ingredient: "Flor de hibiscus",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Té verde",
        perUnit: "",
        perServing: "",
        perDay: ""
      },
      {
        ingredient: "Zinc",
        perUnit: "",
        perServing: "",
        perDay: ""
      }
    ],
    servingText: "Porción de 1 comprimido",
    compositionNotes: "",
    howToTake: "2 a 3 comprimidos por día con un vaso de agua, en ayunas o con las comidas. Conviene empezar con 1 e ir subiendo.",
    forWhom: [
      "Antioxidantes de origen vegetal.",
      "Zinc todos los días."
    ],
    faq: [
    ],
    related: [
      "moringa-vitc-comprimidos",
      "moringa-400",
      "golden-mix-capsulas"
    ],
    pending: [
      "Miligramos de cada ingrediente por comprimido."
    ]
  },
  {
    slug: "polvo-1kg",
    name: "Polvo de moringa 1 kg",
    summary: "Hoja de moringa molida. Para batidos, comidas y mate.",
    presentation: "Paquete de 1 kg",
    format: "polvo",
    needs: [
      "cocinar"
    ],
    price: 40499,
    availability: "available",
    featured: true,
    images: [
      "img/productos/polvo-1kg-1.webp",
      "img/productos/polvo-1kg-escena.webp"
    ],
    unit: "porción de 3 g",
    dailyDose: 1,
    daysSupply: 333,
    supplyText: "1 kg, 3 g por día, 333 porciones",
    ingredients: [
      "moringa"
    ],
    composition: [
      {
        ingredient: "Hoja de Moringa oleifera en polvo",
        perUnit: "3 g",
        perServing: "3 g",
        perDay: "3 g"
      }
    ],
    servingText: "Porción de 3 g (una cucharadita)",
    compositionNotes: "Un solo ingrediente.",
    howToTake: "Sumá 3 g por día a batidos, ensaladas, comidas, mate o infusiones. Conviene empezar con poca cantidad e ir aumentando. El rótulo indica un consumo máximo de 5 g por día.",
    forWhom: [
      "Batidos, comidas y mate.",
      "Uso diario en la cocina.",
      "El formato que más rinde."
    ],
    faq: [
      {
        q: "¿Cuánto rinde?",
        a: "333 porciones de 3 g. Con una porción por día, casi un año."
      },
      {
        q: "¿A qué sabe?",
        a: "Vegetal y suave, como una hoja verde seca."
      },
      {
        q: "¿Cómo se guarda?",
        a: "Bien cerrado, en un lugar fresco y seco, lejos de la luz."
      }
    ],
    related: [
      "polvo-40g",
      "moringa-triturada",
      "moringa-400"
    ],
    pending: [
      "Valores por porción de 3 g (proteína, calcio, hierro, fibra).",
      "Confirmar que una porción de 3 g equivale a una cucharadita."
    ]
  },
  {
    slug: "polvo-40g",
    name: "Polvo de moringa 40 g",
    summary: "Polvo de moringa en frasco de 40 g.",
    presentation: "Frasco de 40 g",
    shippingGrams: 80,
    format: "polvo",
    needs: [
      "cocinar"
    ],
    price: 9100,
    availability: "out-of-stock",
    featured: false,
    images: [
      "img/productos/polvo-40g-1.webp",
      "img/productos/polvo-40g-escena.webp"
    ],
    unit: "porción de 3 g",
    dailyDose: 1,
    daysSupply: 13,
    supplyText: "40 g, 3 g por día, 13 porciones",
    ingredients: [
      "moringa"
    ],
    composition: [
      {
        ingredient: "Hoja de Moringa oleifera en polvo",
        perUnit: "3 g",
        perServing: "3 g",
        perDay: "3 g"
      }
    ],
    servingText: "Porción de 3 g",
    compositionNotes: "Un solo ingrediente.",
    howToTake: "Sumá 3 g por día a infusiones, mate, comidas y postres. El rótulo indica un consumo máximo de 5 g por día.",
    forWhom: [
      "Probar el polvo por primera vez."
    ],
    faq: [
      {
        q: "¿Cuánto rinde?",
        a: "13 porciones de 3 g."
      }
    ],
    related: [
      "polvo-1kg",
      "moringa-triturada",
      "moringa-400"
    ],
    pending: []
  },
  {
    slug: "moringa-triturada",
    name: "Moringa triturada",
    summary: "Hojas y ramitas finas. Para mate e infusiones.",
    presentation: "Caja de 100 g",
    format: "hoja",
    needs: [
      "cocinar"
    ],
    price: 7206,
    availability: "available",
    featured: false,
    images: [
      "img/productos/triturada-1.webp",
      "img/productos/triturada-2.webp"
    ],
    unit: "porción",
    dailyDose: null,
    daysSupply: null,
    supplyText: "",
    ingredients: [
      "moringa"
    ],
    composition: [
      {
        ingredient: "Moringa oleifera triturada (hojas y ramitas finas)",
        perUnit: "",
        perServing: "",
        perDay: ""
      }
    ],
    servingText: "",
    compositionNotes: "Un solo ingrediente. Apto vegano.",
    howToTake: "En el mate, mezclada con tu yerba de siempre. En infusión, con agua caliente, dejá reposar unos minutos y colá.",
    forWhom: [
      "El mate de todos los días.",
      "Infusiones suaves."
    ],
    faq: [
      {
        q: "¿A qué sabe?",
        a: "Suave. Sola o con yerba."
      }
    ],
    related: [
      "polvo-1kg",
      "polvo-40g",
      "moringa-400"
    ],
    pending: [
      "Cantidad por mate o por taza, y cuántas porciones rinde la caja."
    ]
  },
  {
    slug: "golden-mix-comprimidos",
    name: "Golden Mix comprimidos",
    summary: "Golden Mix en comprimidos de 450 mg.",
    presentation: "90 comprimidos de 450 mg",
    format: "comprimidos",
    needs: [
      "digestion"
    ],
    price: null,
    availability: "out-of-stock",
    featured: false,
    images: [
      "img/productos/golden-mix-comprimidos-1.webp",
      "img/productos/golden-mix-comprimidos-escena.webp"
    ],
    unit: "comprimido",
    containers: { count: 1, units: 90, name: "frasco" },
    dailyDose: 3,
    dailyDoseMin: 2,
    daysSupply: 30,
    daysSupplyMax: 45,
    supplyText: "90 comprimidos, 2 a 3 por día, 30 a 45 días",
    ingredients: [
      "curcuma",
      "vitamina-c",
      "jengibre",
      "moringa",
      "pimienta"
    ],
    composition: [
      {
        ingredient: "Cúrcuma (Curcuma longa)",
        perUnit: "135 mg",
        perServing: "405 mg",
        perDay: "405 mg"
      },
      {
        ingredient: "Vitamina C",
        perUnit: "",
        perServing: "47 mg",
        perDay: "47 mg"
      },
      {
        ingredient: "Jengibre, moringa y pimienta negra",
        perUnit: "",
        perServing: "",
        perDay: ""
      }
    ],
    servingText: "Porción de 3 comprimidos (1.350 mg de activos)",
    compositionNotes: "Apto vegano.",
    howToTake: "2 a 3 comprimidos por día con un vaso de agua, en ayunas o con las comidas.",
    forWhom: [
      "Golden Mix en comprimidos.",
      "Más cúrcuma por comprimido."
    ],
    faq: [
      {
        q: "¿Cápsulas o comprimidos?",
        a: "Los comprimidos tienen 1.350 mg de activos por porción de 3. Las cápsulas son más chicas y fáciles de tragar."
      }
    ],
    related: [
      "golden-mix-capsulas",
      "curcuma-plus",
      "combo-3-meses"
    ],
    pending: [
      "Precio del pote solo.",
      "Miligramos de jengibre, moringa y pimienta negra por porción."
    ]
  },
  {
    slug: "pack-3-meses",
    name: "Pack 3 meses",
    summary: "Tres potes de Moringa 400 mg, para tres meses.",
    presentation: "270 comprimidos (3 potes de 90)",
    format: "pack",
    needs: [
      "energia"
    ],
    price: 42000,
    availability: "available",
    featured: true,
    images: [
      "img/productos/pack-3-meses-1.webp"
    ],
    unit: "comprimido",
    containers: { count: 3, units: 90, name: "pote" },
    dailyDose: 3,
    daysSupply: 90,
    supplyText: "270 comprimidos, 3 por día, 90 días",
    ingredients: [
      "moringa"
    ],
    composition: [
      {
        ingredient: "Hoja de Moringa oleifera",
        perUnit: "400 mg",
        perServing: "1200 mg",
        perDay: "1200 mg"
      }
    ],
    servingText: "Porción de 3 comprimidos",
    compositionNotes: "Sin excipientes ni aditivos. Sin lactosa. Apto vegano.",
    howToTake: "3 comprimidos por día, con agua, en ayunas o con las comidas.",
    forWhom: [
      "Tres meses de moringa.",
      "Para compartir en casa."
    ],
    faq: [
      {
        q: "¿Cuánto dura?",
        a: "Cada pote trae 90 comprimidos y dura un mes con 3 por día. Los tres potes rinden 90 días."
      },
      {
        q: "¿Es el mismo producto que Moringa 400 mg?",
        a: "Sí, el mismo comprimido en un pack de 3 potes."
      }
    ],
    related: [
      "moringa-400",
      "combo-3-meses",
      "moringa-vitc-comprimidos"
    ],
    pending: []
  },
  {
    slug: "combo-3-meses",
    name: "Combo 3 meses",
    summary: "Dos potes de Moringa 400 mg y uno de Golden Mix.",
    presentation: "180 comprimidos de moringa (2 potes de 90) + 90 cápsulas de Golden Mix",
    shippingGrams: 225,
    format: "pack",
    needs: [
      "energia",
      "digestion"
    ],
    price: 44000,
    availability: "available",
    featured: false,
    images: [
      "img/productos/combo-3-meses-1.webp"
    ],
    unit: "toma",
    dailyDose: null,
    daysSupply: 90,
    supplyText: "Con 2 comprimidos de moringa y 1 cápsula de Golden Mix por día, los dos rinden 90 días y se terminan juntos.",
    ingredients: [
      "moringa",
      "curcuma",
      "jengibre",
      "pimienta",
      "vitamina-c"
    ],
    composition: [
      {
        ingredient: "Hoja de Moringa oleifera (comprimidos)",
        perUnit: "400 mg",
        perServing: "800 mg",
        perDay: "800 mg"
      },
      {
        ingredient: "Golden Mix (cápsula de 220 mg)",
        perUnit: "220 mg",
        perServing: "220 mg",
        perDay: "220 mg"
      }
    ],
    servingText: "Rutina diaria de 2 comprimidos de moringa y 1 cápsula de Golden Mix",
    compositionNotes: "Sin lactosa.",
    howToTake: "Por día, 2 comprimidos de moringa con las comidas y 1 cápsula de Golden Mix, 30 minutos antes o después de las comidas.",
    forWhom: [
      "Moringa y Golden Mix juntos.",
      "Los dos potes terminan a la par."
    ],
    faq: [
      {
        q: "¿Cuánto dura?",
        a: "Con 2 comprimidos de moringa y 1 cápsula de Golden Mix por día, los dos rinden 90 días y se terminan juntos."
      },
      {
        q: "¿Se pueden tomar juntos?",
        a: "Sí, en el mismo día: la moringa con las comidas y el Golden Mix un rato antes o después."
      }
    ],
    related: [
      "moringa-400",
      "golden-mix-capsulas",
      "pack-3-meses"
    ],
    pending: []
  },
  {
    slug: "centella-vitc",
    name: "Centella asiática + Vitamina C",
    summary: "Centella asiática y vitamina C en comprimidos.",
    presentation: "Comprimidos",
    format: "comprimidos",
    needs: [],
    price: null,
    availability: "coming-soon",
    featured: false,
    images: ["img/productos/centella-vitc-1.webp"],
    unit: "comprimido",
    dailyDose: null,
    daysSupply: null,
    supplyText: "",
    ingredients: ["centella", "vitamina-c"],
    composition: [],
    servingText: "",
    compositionNotes: "",
    howToTake: "",
    forWhom: [],
    faq: [],
    related: ["moringa-vitc-comprimidos", "hibiscus-complex"],
    pending: [
      "Presentación, cantidad por envase, miligramos por comprimido, dosis diaria, precio y foto."
    ]
  },
  {
    slug: "reishi",
    name: "Reishi",
    summary: "Hongo adaptógeno reishi con vitamina B6, en comprimidos.",
    presentation: "Comprimidos",
    format: "comprimidos",
    needs: [],
    price: null,
    availability: "coming-soon",
    featured: false,
    images: ["img/productos/reishi-1.webp"],
    unit: "comprimido",
    dailyDose: null,
    daysSupply: null,
    supplyText: "",
    ingredients: ["reishi", "vitamina-b6"],
    composition: [],
    servingText: "",
    compositionNotes: "",
    howToTake: "",
    forWhom: [],
    faq: [],
    related: ["melena-de-leon", "moringa-400"],
    pending: [
      "Presentación, cantidad por envase, miligramos por comprimido, dosis diaria, precio y foto."
    ]
  },
  {
    slug: "melena-de-leon",
    name: "Melena de león",
    summary: "Hongo adaptógeno melena de león con vitamina B6, en comprimidos.",
    presentation: "Comprimidos",
    format: "comprimidos",
    needs: [],
    price: null,
    availability: "coming-soon",
    featured: false,
    images: ["img/productos/melena-de-leon-1.webp"],
    unit: "comprimido",
    dailyDose: null,
    daysSupply: null,
    supplyText: "",
    ingredients: ["melena", "vitamina-b6"],
    composition: [],
    servingText: "",
    compositionNotes: "",
    howToTake: "",
    forWhom: [],
    faq: [],
    related: ["reishi", "moringa-400"],
    pending: [
      "Presentación, cantidad por envase, miligramos por comprimido, dosis diaria, precio y foto."
    ]
  }
]

export const products: Product[] = [...individuales, ...nuevos, ...combosX2(individuales)]
