// Contenido del caso Toyota — Beyond the Model. Todo es serializable: la
// página (servidor) se lo pasa al recorrido (cliente) como props.
//
// Versión esencial (23 nov 2026): una idea por módulo. Cada uno lleva su
// titular, una frase corta y su pieza visual. El texto completo sigue en
// .claude/knowledge/toyota/caso-de-estudio-beyond-the-model.md.

// Imagen del caso: mientras no exista `src`, se muestra una caja gris con la
// etiqueta que dice qué imagen va ahí
export type ToyotaVisual = {
  label: string;
  src?: string;
};

export type ToyotaItem = {
  title: string;
  text?: string;
};

// Cifra destacada: el número cuenta desde cero al llegar a la vista
// Un paso del recorrido de hoy
export type ToyotaJourneyStep = {
  label: string;
};

// Un cambio de la experiencia tradicional a la propuesta, en pocas palabras
export type ToyotaShift = {
  topic: string;
  before: string;
  after: string;
};

export type ToyotaShiftSet = {
  beforeLabel: string;
  afterLabel: string;
  items: readonly ToyotaShift[];
};

export type ToyotaFact = {
  label: string;
  value: string;
};

// Encabezado de un módulo: eyebrow, titular y bajada
export type ToyotaHead = {
  eyebrow?: string;
  // El eyebrow también pasa a rojo con el scroll
  isEyebrowAccent?: boolean;
  title: string;
  // Palabras del titular que pasan a rojo con el scroll
  accents?: readonly string[];
  lead?: string;
};

// Paso de un recorrido que se dibuja de izquierda a derecha
export type ToyotaStep = {
  label: string;
  // Explicación corta bajo el paso, para no repetirla en otro bloque
  text?: string;
  isHighlight?: boolean;
};

// Apertura de capítulo: palabra gigante entre capas y retícula sobre un fondo
// que se mueve más lento
export type ToyotaOpener = {
  number: string;
  word: string;
  summary: string;
  // Frase distinta para celular, cuando allí el capítulo muestra menos
  mobileSummary?: string;
  background: ToyotaVisual;
  // La foto de fondo es vertical (más alta que la pantalla): con el scroll se
  // recorre entera, de arriba abajo, sin acercarla
  isBackgroundTall?: boolean;
  // La foto de fondo es panorámica (más ancha que la pantalla): con el scroll
  // se recorre de izquierda a derecha, sin acercarla
  isBackgroundWide?: boolean;
  // La foto de fondo se muestra en espejo (de izquierda a derecha)
  isBackgroundMirrored?: boolean;
  // Foto cuadrada que no se amplía para llenar el ancho: va completa, a la
  // izquierda, donde las celdas son ventanas y no tapan a su protagonista
  isBackgroundInset?: boolean;
  // Color del borde de esa foto, para que el resto de la portada continúe igual
  backgroundTone?: string;
  // En celular la foto es una franja 4:3: qué parte se muestra (object-position)
  backgroundFocus?: string;
  // Esa foto viene recortada a su protagonista: se ajusta al espacio libre de
  // la cuadrícula
  isBackgroundFitted?: boolean;
  window: ToyotaVisual;
};

// Tarjeta de la pila: se apila sobre la anterior con su texto al costado
export type ToyotaStackCard = {
  number: string;
  title: string;
  text: string;
};

export type ToyotaBenchmarkReference = {
  name: string;
  strength: string;
  opportunity: string;
  // De los siete criterios del análisis, los que esa referente cumple bien
  // (los de su fortaleza)
  criteria: readonly string[];
  visual: ToyotaVisual;
};

export type ToyotaLayer = {
  number: string;
  name: string;
  text: string;
  // Lo que esa capa garantiza para que la experiencia sea confiable
  guarantees: readonly string[];
};

// Una etapa del concepto, sobre los pasos del flujo que abarca
export type ToyotaFlowStage = {
  label: string;
  span: number;
  isHighlight?: boolean;
};

// La decisión del diagrama de celular: tras el paso afterStep, «No» devuelve
// al paso anterior
export type ToyotaFlowDecision = {
  afterStep: number;
  question: string;
  yes: string;
  no: string;
  retryText: string;
};

// Etiquetas compartidas por los capítulos
export type ToyotaLabels = {
  navigation: string;
  menu: string;
  // El auto del avance: su nombre como control y la pista al pasarle el cursor
  carControl: string;
  carHint: string;
};

export type ToyotaCover = {
  title: string;
  // Un solo párrafo con lo esencial: la bajada y el reto, juntos
  intro: string;
  visual: ToyotaVisual;
  factsTitle: string;
  facts: readonly ToyotaFact[];
  scrollHint: string;
};

// 01 · Contexto: Toyota en Colombia, el problema y la oportunidad, y la
// solución (los tres pilares)
export type ToyotaOverview = {
  opener: ToyotaOpener;
  context: {
    head: ToyotaHead;
    journeyLabel: string;
    journey: readonly ToyotaJourneyStep[];
  };
  // La solución: su titular (la frase del proyecto) va sobre los pilares
  description: {
    head: ToyotaHead;
    pillarsWord: string;
    // Una sola imagen larga (vertical) para los tres pilares
    pillarsVisual: ToyotaVisual;
    pillars: readonly ToyotaStackCard[];
  };
  problem: {
    problemEyebrow: string;
    problem: string;
    opportunityEyebrow: string;
    opportunity: string;
  };
};

// 02 · Discovery: benchmark, problema y usuario, y
// el trabajo central
export type ToyotaDiscovery = {
  opener: ToyotaOpener;
  benchmark: {
    head: ToyotaHead;
    strengthLabel: string;
    opportunityLabel: string;
    references: readonly ToyotaBenchmarkReference[];
  };
  problem: {
    head: ToyotaHead;
    model: readonly ToyotaStep[];
  };
  // La persona usuaria en un solo bloque: su foto, quiénes son (segmentos con
  // su necesidad), dónde se traban (puntos de dolor, en etiquetas) y el
  // trabajo que quieren lograr (Job Statement)
  user: {
    head: ToyotaHead;
    // Foto de la persona usuaria
    visual: ToyotaVisual;
    segmentsLabel: string;
    segments: readonly ToyotaItem[];
    painsLabel: string;
    pains: readonly string[];
    jobLabel: string;
    // Cuando… quiero… para… (la palabra clave va en rojo)
    job: readonly ToyotaItem[];
  };
};

// 03 · Strategy: propuesta de valor, trazabilidad de objetivos e IA
export type ToyotaStrategy = {
  opener: ToyotaOpener;
  value: {
    promise: string;
    shifts: ToyotaShiftSet;
    photo: ToyotaVisual;
  };
  ai: {
    head: ToyotaHead;
    layers: readonly ToyotaLayer[];
  };
};

// 04 · Producto: lógica de recomendación y flujo (con sus variantes)
export type ToyotaProduct = {
  opener: ToyotaOpener;
  logic: {
    head: ToyotaHead;
    statement: string;
  };
  // El flujo como diagrama: el camino principal,
  // las salidas hacia Toyota y el resultado abierto en sus variantes. El paso
  // destacado (isHighlight) es el resultado
  flow: {
    head: ToyotaHead;
    // Las seis etapas del concepto, sobre los pasos que abarca cada una
    stages: readonly ToyotaFlowStage[];
    steps: readonly ToyotaStep[];
    exitsLabel: string;
    exits: readonly string[];
    decision: ToyotaFlowDecision;
  };
};

// 05 · Wireframes
export type ToyotaWireframes = {
  opener: ToyotaOpener;
  head: ToyotaHead;
  visual: ToyotaVisual;
};

// 06 · El sistema de diseño del prototipo
export type ToyotaDesign = {
  opener: ToyotaOpener;
  head: ToyotaHead;
  system: ToyotaDesignSystem;
};

// 07 · Prototipo: su espacio y el enlace a las pantallas
export type ToyotaPrototype = {
  opener: ToyotaOpener;
  head: ToyotaHead;
  visual: ToyotaVisual;
  link: { label: string; href: string };
};

// Sistema de diseño interactivo: un índice de fundamentos y esenciales y una
// hoja con la muestra viva de cada elemento. Al elegir un elemento en el
// índice, su hoja reemplaza a la anterior.
export type ToyotaDesignSpec = {
  label: string;
  value: string;
  // Color que se muestra junto al valor (para los colores de la marca)
  swatch?: string;
};

export type ToyotaDesignItem = {
  id: string;
  group: 'foundation' | 'essential';
  number: string;
  name: string;
  // Valores que enseña la muestra (colores y escala de tipografía)
  specs?: readonly ToyotaDesignSpec[];
};

// Textos de las muestras vivas del sistema (lo que se ve en cada hoja)
export type ToyotaDesignSample = {
  type: { fieldLabel: string; placeholder: string; text: string };
  icons: {
    groups: readonly {
      label: string;
      items: readonly { id: string; name: string }[];
    }[];
  };
  motion: {
    demos: readonly {
      id: string;
      name: string;
      spec: string;
      label?: string;
    }[];
  };
  access: {
    pairs: readonly { name: string; fg: string; bg: string }[];
    ratioLabel: string;
    focusLabel: string;
    touchLabel: string;
    focusText: string;
  };
  button: {
    variants: readonly string[];
    states: readonly string[];
    text: string;
    link: string;
  };
  chip: {
    stateLabels: readonly string[];
    options: readonly string[];
    groupLabel: string;
    tagLabel: string;
    tag: string;
  };
  question: {
    step: string;
    title: string;
    progressTotal: number;
    progressCurrent: number;
    statesLabel: string;
    states: readonly { label: string; current: number }[];
  };
};

export type ToyotaDesignSystem = {
  foundationsLabel: string;
  essentialsLabel: string;
  // Nombre del índice, para el lector de pantalla
  indexLabel: string;
  labels: {
    copy: string;
    copied: string;
  };
  sample: ToyotaDesignSample;
  items: readonly ToyotaDesignItem[];
};

// 08 · Validation: solo con evidencia real
export type ToyotaValidation = {
  opener: ToyotaOpener;
  plan: {
    head: ToyotaHead;
    statement: string;
    tasksLabel: string;
    tasks: readonly string[];
    participants: {
      label: string;
      items: readonly ToyotaItem[];
    };
    metrics: {
      label: string;
      badge: string;
      items: readonly ToyotaItem[];
    };
    findings: {
      label: string;
      badge: string;
      items: readonly ToyotaItem[];
    };
  };
  next: {
    head: ToyotaHead;
    steps: readonly string[];
  };
  closing: {
    title: string;
    note: string;
  };
};

// Capítulo en el menú: número del caso y nombre (en inglés, como pide el caso)
export type ToyotaSection = {
  number: string;
  name: string;
};

// El auto que recorre la línea de avance del índice: la carrocería y una
// llanta (la misma para las dos ruedas), con fondo transparente
export type ToyotaProgressCar = {
  body: string;
  wheel: string;
};

export type ToyotaStory = {
  sections: readonly ToyotaSection[];
  labels: ToyotaLabels;
  progressCar: ToyotaProgressCar;
  cover: ToyotaCover;
  overview: ToyotaOverview;
  discovery: ToyotaDiscovery;
  strategy: ToyotaStrategy;
  product: ToyotaProduct;
  wireframes: ToyotaWireframes;
  design: ToyotaDesign;
  prototype: ToyotaPrototype;
  validation: ToyotaValidation;
};
