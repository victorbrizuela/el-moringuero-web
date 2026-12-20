import type { Article, Ingredient, Recipe, Faq } from '@/types/content'

// Textos de la sección Aprendé. Son suplementos dietarios: usar "acompaña", "aporta", "contribuye", nunca "cura" ni "trata".

export const article: Article = {
  kicker: "Nota de tapa",
  title: "¿Qué es la moringa?",
  lead: "Un árbol de hojas chiquitas que crece feliz en el calor de Misiones. Te contamos de dónde viene, a qué sabe y cómo se toma.",
  image: "img/editorial/hojas-sol.webp",
  imageAlt: "Ramas de moringa al sol",
  readingTime: "3 minutos de lectura",
  blocks: [
    {
      title: "Un árbol, no un yuyo",
      text: "La moringa (Moringa oleifera) es un árbol originario del sur de Asia. Crece rápido, aguanta el calor y da hojas todo el año. Por eso se adaptó tan bien a la tierra colorada misionera."
    },
    {
      title: "La parte que se usa",
      text: "De la planta se aprovecha sobre todo la hoja. Es chica, ovalada y de un verde parejo. Se cosecha la rama entera, se seca a la sombra y después se separa la hoja para molerla."
    },
    {
      title: "A qué sabe",
      text: "Tiene un sabor vegetal suave, parecido al de una hoja verde seca, con un fondo apenas picante. En comprimidos o cápsulas no se siente. En polvo se nota más y combina bien con frutas, mate y comidas saladas."
    },
    {
      title: "Qué aporta",
      text: "La hoja de moringa reúne vitaminas, ácidos fenólicos y flavonoides como la quercetina y el kaempferol. Varios de esos compuestos actúan como antioxidantes. Es una forma simple de sumar nutrientes a lo que ya comés."
    },
    {
      title: "Cómo se toma",
      text: "En comprimidos o cápsulas, con agua y con las comidas. En polvo, una porción por día en batidos, comidas o mate. Triturada, en el mate o en infusión. Si es tu primera vez, empezá con poca cantidad."
    },
    {
      title: "Cómo la hacemos nosotros",
      text: "La plantamos y la cosechamos en nuestro campo de Olegario Víctor Andrade, sin agroquímicos. La secamos en invernadero, la molemos y la envasamos. Cada envase sale de acá."
    }
  ]
}

export const ingredients: Ingredient[] = [
  {
    id: "moringa",
    name: "Moringa",
    scientificName: "Moringa oleifera",
    color: "#5E9130",
    whatItIs: "La hoja seca y molida del árbol de moringa. Es la base de toda la línea y la cultivamos nosotros en Misiones.",
    use: "Reúne vitaminas y compuestos vegetales con acción antioxidante, como la quercetina. Se usa para sumar nutrientes a la alimentación de todos los días.",
    products: [
      "moringa-400",
      "polvo-1kg",
      "moringa-triturada",
      "moringa-vitc-comprimidos"
    ]
  },
  {
    id: "curcuma",
    name: "Cúrcuma",
    scientificName: "Curcuma longa",
    color: "#E09A1F",
    whatItIs: "Una raíz de color naranja intenso, pariente del jengibre. Su compuesto más estudiado es la curcumina.",
    use: "Se usa tradicionalmente para aliviar molestias digestivas leves. En estudios con personas con dolor articular, el extracto de cúrcuma ayudó a reducir el dolor.",
    products: [
      "golden-mix-capsulas",
      "curcuma-plus",
      "golden-mix-comprimidos"
    ]
  },
  {
    id: "pimienta",
    name: "Pimienta negra",
    scientificName: "Piper nigrum",
    color: "#3B2A20",
    whatItIs: "El grano seco de la pimienta. Contiene piperina, que es lo que le da el picor.",
    use: "La piperina mejora la absorción de la curcumina. Por eso la pimienta negra va siempre al lado de la cúrcuma.",
    products: [
      "golden-mix-capsulas",
      "curcuma-plus"
    ]
  },
  {
    id: "jengibre",
    name: "Jengibre",
    scientificName: "Zingiber officinale",
    color: "#C98A4B",
    whatItIs: "Una raíz aromática y picante, usada en la cocina y en infusiones desde hace siglos.",
    use: "Se usa tradicionalmente para acompañar la digestión. En el Golden Mix suma sabor y completa la fórmula con la cúrcuma.",
    products: [
      "golden-mix-capsulas",
      "golden-mix-comprimidos"
    ]
  },
  {
    id: "vitamina-c",
    name: "Vitamina C",
    scientificName: "Ácido ascórbico",
    color: "#EE7B1C",
    whatItIs: "Una vitamina que el cuerpo no fabrica ni guarda, así que hay que incorporarla todos los días.",
    use: "Contribuye al funcionamiento normal del sistema inmune, a la formación de colágeno y a proteger las células del daño oxidativo.",
    products: [
      "moringa-vitc-comprimidos",
      "moringa-vitc-capsulas",
      "golden-mix-capsulas",
      "curcuma-plus"
    ]
  },
  {
    id: "hibiscus",
    name: "Ibiscus",
    scientificName: "Hibiscus sabdariffa",
    color: "#B3274C",
    whatItIs: "La flor seca del ibiscus, también llamada rosella o flor de Jamaica. Da una infusión roja y algo ácida.",
    use: "Sus flores secas se usan para preparar un té rojo y ácido. En Hibiscus Complex va junto con té verde y zinc.",
    products: [
      "hibiscus-complex"
    ]
  },
  {
    id: "magnesio",
    name: "Magnesio",
    scientificName: "Mineral",
    color: "#2F7C8A",
    whatItIs: "Un mineral que participa en muchísimas funciones del cuerpo. El citrato es una de las formas que mejor se absorbe.",
    use: "Contribuye al funcionamiento normal de los músculos y del sistema nervioso, y ayuda a disminuir el cansancio y la fatiga.",
    products: [
      "citrato-magnesio",
      "moringa-magnesio"
    ]
  }
]

export const recipes: Recipe[] = [
  {
    slug: "batido-verde",
    name: "Batido verde de banana",
    with: "Polvo de moringa",
    time: "5 minutos",
    yields: "1 vaso",
    image: "img/editorial/batido.webp",
    ingredients: [
      "1 banana madura",
      "1 vaso de leche o bebida vegetal",
      "1 porción de polvo de moringa (3 g)",
      "Hielo y miel a gusto"
    ],
    steps: [
      "Poné todo en la licuadora.",
      "Licuá un minuto, hasta que quede cremoso.",
      "Tomalo en el momento, porque el color se apaga si espera."
    ],
    pendingAmount: null,
    product: "polvo-1kg"
  },
  {
    slug: "mate-moringa",
    name: "Mate con moringa",
    with: "Moringa triturada",
    time: "2 minutos",
    yields: "1 mate",
    image: "img/editorial/mate.webp",
    ingredients: [
      "Tu yerba de siempre",
      "Una cucharada de moringa triturada",
      "Agua caliente, sin hervir"
    ],
    steps: [
      "Mezclá la moringa con la yerba antes de armar el mate.",
      "Cebá como siempre. El sabor de la yerba sigue mandando.",
      "Si recién empezás, poné menos y andá subiendo de a poco."
    ],
    pendingAmount: null,
    product: "moringa-triturada"
  },
  {
    slug: "infusion",
    name: "Infusión de hoja",
    with: "Moringa triturada",
    time: "6 minutos",
    yields: "1 taza",
    image: "img/editorial/infusion.webp",
    ingredients: [
      "Una cucharadita de moringa triturada",
      "1 taza de agua caliente, sin hervir",
      "Limón o miel a gusto"
    ],
    steps: [
      "Poné la moringa en la taza o en un infusor.",
      "Agregá el agua y dejá reposar cinco minutos.",
      "Colá y tomala tibia, sola o con limón."
    ],
    pendingAmount: null,
    product: "moringa-triturada"
  },
  {
    slug: "aderezo",
    name: "Aderezo verde para ensaladas",
    with: "Polvo de moringa",
    time: "3 minutos",
    yields: "1 ensalada",
    image: "img/editorial/ensalada.webp",
    ingredients: [
      "3 cucharadas de aceite de oliva",
      "Jugo de medio limón",
      "Media porción de polvo de moringa",
      "Sal y pimienta"
    ],
    steps: [
      "Batí todo con un tenedor en un frasco o un bol.",
      "Probá y ajustá la sal.",
      "Volcalo sobre la ensalada justo antes de servir."
    ],
    pendingAmount: null,
    product: "polvo-1kg"
  },
  {
    slug: "chipa-verde",
    name: "Chipa verde",
    with: "Polvo de moringa",
    time: "40 minutos",
    yields: "Unas 25 chipas",
    image: "img/editorial/chipa.webp",
    ingredients: [
      "500 g de almidón de mandioca",
      "250 g de queso duro rallado",
      "100 g de manteca blanda",
      "2 huevos",
      "Un chorrito de leche y una pizca de sal",
      "1 cucharada de polvo de moringa para toda la tanda"
    ],
    steps: [
      "Mezclá el almidón con el polvo de moringa y la sal.",
      "Sumá la manteca, los huevos y el queso, y uní con la leche hasta tener una masa que no se pegue.",
      "Armá bolitas y cocinalas en horno caliente unos 20 minutos, hasta que estén doradas abajo."
    ],
    pendingAmount: null,
    product: "polvo-1kg"
  }
]

export const generalFaq: Faq[] = [
  {
    q: "¿La moringa es un medicamento?",
    a: "No, son suplementos dietarios. Suman nutrientes a lo que ya comés."
  },
  {
    q: "¿Quién tiene que consultar antes de tomarla?",
    a: "Si estás embarazada, amamantando, tomás medicación o tenés una condición de salud, conviene que lo charles con tu médico antes de empezar."
  },
  {
    q: "¿Tienen registro?",
    a: "Sí. Elaboramos en un establecimiento con Registro Nacional de Establecimiento (RNE 14001431), y la hoja de moringa está admitida en el Código Alimentario Argentino."
  },
  {
    q: "¿Comprimidos, cápsulas o polvo?",
    a: "Los comprimidos y las cápsulas no tienen sabor y son fáciles de llevar. El polvo rinde más y sirve para cocinar. La hoja triturada es para mate e infusiones."
  },
  {
    q: "¿Cómo compro?",
    a: "Armás el pedido en la tienda y lo mandás por WhatsApp. Ahí coordinamos el pago y el envío a cualquier punto del país, o el retiro en Posadas. También podés comprarnos en Mercado Libre."
  }
]
