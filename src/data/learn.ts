import type { Article, Ingredient, Recipe, Faq } from '@/types/content'

// Textos de La moringa, Ingredientes, Recetas y preguntas. Son suplementos dietarios: los beneficios van en positivo y con fuente, nunca "cura" ni "trata".

export const article: Article = {
  kicker: "Nota de tapa",
  title: "¿Qué es la moringa?",
  lead: "Un árbol de hojas pequeñas que se da muy bien en el clima de Misiones. Su origen, lo que aporta y cómo sumarla a tu rutina.",
  image: "img/editorial/hojas-sol.webp",
  imageAlt: "Ramas de moringa al sol",
  blocks: [
    {
      title: "Un árbol que llegó de lejos",
      text: "La moringa (Moringa oleifera) es originaria de las laderas del Himalaya, en el norte de la India, y hoy se cultiva en las regiones tropicales y subtropicales de todo el mundo. Crece rápido y aguanta bien el calor y la sequía.",
      source: { label: "Saini y otros, 3 Biotech, 2016", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5033775/" }
    },
    {
      title: "A qué sabe",
      text: "Sabor vegetal suave, con un fondo apenas picante. En comprimidos y cápsulas no se percibe. En polvo combina con frutas, con el mate y con platos salados."
    },
    {
      title: "Qué aporta",
      text: "La hoja seca concentra minerales, proteína y vitaminas, además de compuestos vegetales con acción antioxidante, como la quercetina y el kaempferol. Una porción chica suma mucho a la alimentación diaria.",
      source: { label: "Vergara-Jiménez y otros, Antioxidants, 2017", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5745501/" }
    },
    {
      title: "Reconocida como alimento",
      text: "Desde 2018 la hoja de moringa forma parte del Código Alimentario Argentino. Se consume en infusiones y como ingrediente, igual que otras hierbas.",
      source: { label: "Resolución Conjunta 15/2018, Boletín Oficial", url: "https://www.boletinoficial.gob.ar/detalleAviso/primera/196328/20181121" }
    },
    {
      title: "Cómo se toma",
      text: "En comprimidos o cápsulas, con agua, en ayunas o con las comidas. En polvo, en batidos, jugos o comidas. Triturada, en el mate o en infusión. Lo ideal es empezar de a poco e ir subiendo hasta la dosis de cada producto."
    },
    {
      title: "Cómo la elaboramos",
      text: "La cultivamos sin agroquímicos en nuestros predios de Olegario Víctor Andrade, en el entorno de la selva misionera. Cortamos la rama a mano, la secamos de manera natural en invernadero y la molemos y envasamos en nuestro establecimiento."
    }
  ]
}

/**
 * Lo que aporta la hoja seca, cada 100 g. Valores medidos en hoja seca de Moringa oleifera
 * (Moyo y otros, African Journal of Biotechnology 10(60):12925-12933, 2011).
 * Para comparar con otros alimentos ("X veces más que...") hace falta una tabla oficial
 * de composición de esos alimentos: queda pendiente hasta tenerla.
 */
export const leafNutrients = {
  source: { label: "Moyo y otros, African Journal of Biotechnology, 2011", url: "https://www.ajol.info/index.php/ajb/article/view/96497" },
  items: [
    { name: "Calcio", value: "3,65 g", note: "para los huesos y los músculos" },
    { name: "Proteína", value: "30 g", note: "un tercio de la hoja seca" },
    { name: "Potasio", value: "1,5 g", note: "para el corazón y los músculos" },
    { name: "Magnesio", value: "500 mg", note: "ayuda a reducir el cansancio" },
    { name: "Hierro", value: "49 mg", note: "para la sangre" },
    { name: "Vitamina E", value: "77 mg", note: "antioxidante" },
    { name: "Betacaroteno", value: "18,5 mg", note: "el cuerpo lo convierte en vitamina A" },
  ],
}

/**
 * Comparaciones "gramo por gramo" de la hoja seca. SIN VERIFICAR: son las que circulan desde
 * Fuglie (2001) y se repiten sin una fuente primaria a mano. Se muestran marcadas como a verificar
 * hasta reemplazarlas por cuentas propias con tablas de composición (USDA, ARGENFOODS).
 */
export const leafComparisons = {
  verified: false,
  items: [
    { times: 17, nutrient: "Calcio", food: "Leche", against: "que la leche", image: "img/comparacion/leche.webp" },
    { times: 25, nutrient: "Hierro", food: "Espinaca", against: "que la espinaca", image: "img/comparacion/espinaca.webp" },
    { times: 15, nutrient: "Potasio", food: "Banana", against: "que la banana", image: "img/comparacion/banana.webp" },
    { times: 10, nutrient: "Vitamina A", food: "Zanahoria", against: "que la zanahoria", image: "img/comparacion/zanahoria.webp" },
    { times: 9, nutrient: "Proteína", food: "Yogur", against: "que el yogur", image: "img/comparacion/yogur.webp" },
  ],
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
    name: "Hibiscus",
    scientificName: "Hibiscus sabdariffa",
    color: "#B3274C",
    whatItIs: "La flor seca del hibiscus, también llamada rosella o flor de Jamaica. Da una infusión roja y algo ácida.",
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
  },
  {
    id: "centella",
    name: "Centella asiática",
    scientificName: "Centella asiatica",
    color: "#4E8A3A",
    whatItIs: "Una planta rastrera de hojas chicas en forma de abanico, que crece en lugares húmedos. Se usa la hoja seca.",
    use: "En la India forma parte de la medicina ayurvédica desde hace miles de años. En Centella asiática + Vitamina C va junto con vitamina C.",
    source: { label: "Gohil y otros, Indian Journal of Pharmaceutical Sciences, 2010", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3116297/" },
    products: [
      "centella-vitc"
    ]
  },
  {
    id: "reishi",
    name: "Reishi",
    scientificName: "Ganoderma lucidum",
    color: "#7A3B2E",
    whatItIs: "Un hongo de textura leñosa, con el sombrero rojizo y brillante. En China se lo llama lingzhi.",
    use: "Se usa en la medicina tradicional china desde hace más de 2000 años. Hoy se consume en polvo, en té y como suplemento.",
    source: { label: "Chan y otros, Pharmaceutical Biology, 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8409941/" },
    products: [
      "reishi"
    ]
  },
  {
    id: "melena",
    name: "Melena de león",
    scientificName: "Hericium erinaceus",
    color: "#B59A6A",
    whatItIs: "Un hongo comestible, blanco y de aspecto peludo, nativo de América del Norte, Europa y Asia.",
    use: "Tiene una larga tradición en la medicina china, y hoy se consume también como suplemento.",
    source: { label: "Menon y otros, Frontiers in Nutrition, 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12434001/" },
    products: [
      "melena-de-leon"
    ]
  },
  {
    id: "te-verde",
    name: "Té verde",
    scientificName: "Camellia sinensis",
    color: "#4E804A",
    whatItIs: "La misma hoja del té, sin fermentar.",
    use: "Se usa tradicionalmente para aliviar el cansancio y la sensación de debilidad.",
    products: []
  },
  {
    id: "zinc",
    name: "Zinc",
    scientificName: "Mineral",
    color: "#8A9AA6",
    whatItIs: "Un mineral que el cuerpo usa todos los días, en poca cantidad.",
    use: "Contribuye al funcionamiento normal del sistema inmunitario y a mantener la piel, el pelo y las uñas.",
    products: []
  },
  {
    id: "vitamina-b6",
    name: "Vitamina B6",
    scientificName: "Piridoxina",
    color: "#C9A25A",
    whatItIs: "Una vitamina del grupo B que el cuerpo usa todos los días y no puede guardar, así que hay que sumarla con la alimentación.",
    use: "Contribuye a reducir el cansancio y al funcionamiento normal del sistema nervioso y del sistema inmunitario.",
    source: { label: "Reglamento (UE) 432/2012, declaraciones autorizadas", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32012R0432" },
    products: []
  },
  {
    id: "graviola",
    name: "Graviola",
    scientificName: "Annona muricata",
    color: "#6E8C54",
    whatItIs: "Un árbol tropical de América, de fruto grande y verde con espinas blandas. También se la conoce como guanábana.",
    use: "La usamos en tintura madre, sola o con moringa.",
    products: []
  },
  {
    id: "carqueja",
    name: "Carqueja",
    scientificName: "Baccharis trimera",
    color: "#7A8C3E",
    whatItIs: "Una planta de tallos alados que crece en el sur de Sudamérica. En Argentina es de las hierbas más usadas en infusiones y en el mate.",
    use: "La usamos en tintura madre.",
    products: []
  },
  {
    id: "frambuesa",
    name: "Frambuesa",
    scientificName: "Rubus idaeus",
    color: "#A8304A",
    whatItIs: "Un arbusto de hojas dentadas y frutos rojos, de la misma familia que la rosa.",
    use: "La usamos en tintura madre.",
    products: []
  },
  {
    id: "pasionaria",
    name: "Pasionaria",
    scientificName: "Passiflora",
    color: "#704E8E",
    whatItIs: "Una enredadera de flores grandes y vistosas, la planta del mburucuyá. Crece en el norte argentino y en el Litoral.",
    use: "La usamos en tintura madre, con moringa.",
    products: []
  },
  {
    id: "yacon",
    name: "Yacón",
    scientificName: "Smallanthus sonchifolius",
    color: "#B0682C",
    whatItIs: "Una raíz de origen andino, jugosa y de sabor dulce. También se cultiva en Misiones.",
    use: "La ofrecemos en comprimidos.",
    products: []
  },
  {
    id: "ortiga",
    name: "Ortiga",
    scientificName: "Urtica dioica",
    color: "#4E7A3A",
    whatItIs: "Una planta de hojas dentadas que se usa desde hace siglos en infusiones y en la cocina.",
    use: "Se usa tradicionalmente para acompañar las articulaciones y como diurético suave.",
    source: { label: "Agencia Europea de Medicamentos, monografía de Urtica dioica", url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-urtica-dioica-l-urtica-urens-l-folium_en.pdf" },
    products: []
  }
]

export const recipes: Recipe[] = [
  {
    slug: "batido-verde",
    kind: "bebida",
    intro: "Un desayuno rápido que se arma en la licuadora. La banana le da cuerpo y tapa el gusto vegetal de la hoja.",
    tip: "Con fruta congelada queda más espeso y frío, sin agregar hielo.",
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
      "Tomalo recién hecho, antes de que pierda el color."
    ],
    pendingAmount: null,
    product: "polvo-1kg"
  },
  {
    slug: "mate-moringa",
    kind: "bebida",
    intro: "La forma más simple de tomar moringa todos los días. Va mezclada con la yerba y casi no cambia el sabor del mate.",
    tip: "Mezclala bien con la yerba antes de cebar, así no se va al fondo.",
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
      "Cebá como siempre. La yerba sigue siendo el sabor principal.",
      "Si es la primera vez, empezá con poca cantidad y aumentala de a poco."
    ],
    pendingAmount: null,
    product: "moringa-triturada"
  },
  {
    slug: "infusion",
    kind: "bebida",
    intro: "Una taza suave para la tarde o después de comer. Sola tiene gusto a hierba seca y con limón queda más fresca.",
    tip: "Con agua hirviendo la hoja se amarga. Dejá que baje un minuto antes de verterla.",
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
    kind: "comida",
    intro: "Un aderezo verde que levanta cualquier ensalada de hojas, tomate o legumbres.",
    tip: "También sirve para pinchar con pan o para terminar verduras asadas.",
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
    kind: "comida",
    intro: "La chipa de siempre, con un toque verde. La moringa se nota poco en el sabor y mucho en el color.",
    tip: "Si la masa queda seca, sumá leche de a cucharadas hasta que se despegue de las manos.",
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
  },
  {
    slug: "limonada-moringa",
    kind: "bebida",
    intro: "Una limonada para los días de calor. El limón y la menta hacen que la moringa casi no se sienta.",
    tip: "Dejala en la heladera media hora antes de servir y queda más rica.",
    name: "Limonada con moringa",
    with: "Polvo de moringa",
    time: "5 minutos",
    yields: "1 jarra",
    image: "img/editorial/limonada.webp",
    imageFocus: "50% 35%",
    ingredients: [
      "1 litro de agua fría",
      "Jugo de 3 limones",
      "1 porción de polvo de moringa (3 g)",
      "Menta, hielo y miel a gusto"
    ],
    steps: [
      "Disolvé el polvo en un poco del jugo de limón, para que no queden grumos.",
      "Sumá el agua, la menta y la miel, y mezclá bien.",
      "Serví con hielo y revolvé la jarra antes de cada vaso, porque el polvo se asienta."
    ],
    pendingAmount: null,
    product: "polvo-40g"
  },
  {
    slug: "hummus-verde",
    kind: "comida",
    intro: "Un hummus cremoso y bien verde, para la picada o para untar en el pan.",
    tip: "Con el agua bien fría queda más liviano y suave.",
    name: "Hummus verde",
    with: "Polvo de moringa",
    time: "10 minutos",
    yields: "1 bol",
    image: "img/editorial/hummus.webp",
    imageFocus: "50% 55%",
    ingredients: [
      "1 lata de garbanzos cocidos, escurridos",
      "2 cucharadas de pasta de sésamo",
      "Jugo de medio limón y 1 diente de ajo",
      "1 porción de polvo de moringa (3 g)",
      "Aceite de oliva, sal y comino a gusto"
    ],
    steps: [
      "Procesá los garbanzos con la pasta de sésamo, el limón y el ajo.",
      "Sumá la moringa y un chorrito de agua fría, hasta que quede cremoso.",
      "Serví con un hilo de aceite de oliva y pan o bastones de verdura."
    ],
    pendingAmount: null,
    product: "polvo-1kg"
  }
]

export const generalFaq: Faq[] = [
  {
    q: "¿La moringa es un medicamento?",
    a: "No. Son suplementos dietarios, pensados para complementar la alimentación de todos los días."
  },
  {
    q: "¿Quién tiene que consultar antes de tomarla?",
    a: "Si estás embarazada o amamantando, tomás alguna medicación o tenés una condición de salud, te recomendamos consultarlo con tu médico antes de empezar."
  },
  {
    q: "¿Tienen registro?",
    a: "Sí. Nuestra moringa está habilitada por ANMAT. La elaboramos en un establecimiento con Registro Nacional de Establecimiento (RNE 14001431), y la hoja de moringa está admitida en el Código Alimentario Argentino."
  },
  {
    q: "¿Comprimidos, cápsulas o polvo?",
    a: "Los comprimidos y las cápsulas no tienen sabor y son prácticos para llevar. El polvo rinde más y se puede sumar a las comidas. La moringa triturada es para el mate y las infusiones."
  },
  {
    q: "¿Cómo compro?",
    a: "En la tienda de este sitio, pagando con Mercado Pago o por transferencia. Enviamos a todo el país o podés retirar en Posadas. También estamos en Mercado Libre."
  },
  {
    q: "¿Puedo devolver una compra?",
    a: "Sí. Tenés 10 días corridos desde que recibiste el pedido para arrepentirte, sin dar explicaciones. Usá el Botón de arrepentimiento, al pie de cada página, y el envío de vuelta corre por nuestra cuenta."
  },
  {
    q: "¿Venden por cantidad?",
    a: "Sí. Vendemos moringa en polvo por kilo a otras industrias y a emprendedores. Escribinos por WhatsApp con la cantidad y te pasamos el precio."
  }
]
