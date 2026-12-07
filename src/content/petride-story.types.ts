import type { PetDesignSystem } from '@/content/pet-design-system.types';

// Contenido del caso de PetRide, contado con scroll libre. Cada capítulo
// sale del documento de definición del producto.

export type PetLabeledText = {
  title: string;
  text: string;
};

export type PetListBlock = {
  title: string;
  items: readonly string[];
};

export type PetEmpathyBlock = PetListBlock & {
  // Versión corta de cada punto para celular, en el mismo orden que items
  shortItems: readonly string[];
};

export type PetChapterHead = {
  title: string;
  // El título puede quedar solo para lectores de pantalla y para el salto del
  // menú, sin verse en la página
  hideTitle?: boolean;
  // La bajada es opcional: hay capítulos que abren solo con el título
  lead?: string;
};

export type PetImage = {
  src: string;
  alt: string;
};

export type PetCollagePhoto = {
  // Etiqueta del espacio gris mientras la foto no llega
  label: string;
  image?: PetImage;
};

export type PetCompetitorLogo = {
  src: string;
  alt: string;
  tone: 'cabify' | 'uber' | 'indrive';
};

export type PetBenchmarkState = 'yes' | 'partial' | 'no' | 'unknown';

export type PetBenchmarkCell = {
  state: PetBenchmarkState;
  note: string;
};

export type PetBenchmarkRow = {
  feature: string;
  /** Versión corta para los desplegables de celular: cabe en una línea */
  shortFeature: string;
  cells: readonly PetBenchmarkCell[];
};

export type PetJourneyStage = {
  name: string;
  emotion: string;
  // Qué tan positiva es la emoción, de 1 (muy baja) a 5 (muy alta): da la
  // altura del punto en la curva de emoción
  level: number;
  opportunity: string;
};

export type PetSiteGroup = {
  name: string;
  screens: readonly string[];
};

export type PetFlowNodeKind = 'step' | 'decision' | 'end';

export type PetFlowNode = {
  label: string;
  kind: PetFlowNodeKind;
  detail: string;
  // Camino alterno que sale de una decisión
  branch?: string;
  // Paso al que vuelve ese camino alterno (el nombre de otro paso del flujo)
  returnTo?: string;
};

export type PetUserFlow = {
  name: string;
  goal: string;
  nodes: readonly PetFlowNode[];
};

export type PetFlowScreen = {
  // Ruta de la pantalla en el prototipo (/prototypes/petride/screens/<key>)
  key: string;
  label: string;
  title: string;
  text: string;
};

// Un flujo del prototipo mostrado en el caso: título y sus pantallas en orden
export type PetFlowShow = {
  title: string;
  screens: readonly PetFlowScreen[];
};

// Controles del carrusel de pantallas en celular
export type PetFlowShowLabels = {
  // "{current} / {total}"
  counter: string;
  // "Ver pantalla {number}"
  goTo: string;
  expand: string;
  close: string;
};

// Pantallas que tienen wireframe: su dibujo vive en el código y aquí solo va
// el nombre que se lee debajo de cada hoja
export type PetWireframeKey = 'home' | 'identity' | 'fare' | 'rating';

export type PetWireframe = {
  key: PetWireframeKey;
  name: string;
};

export type PetrideStory = {
  // Nombres de los capítulos, para el submenú lateral
  sections: readonly string[];
  labels: {
    nav: string;
    navOpen: string;
    jumping: string;
    placeholder: string;
  };
  intro: {
    wordmark: string;
    // Logo de PetRide, que acompaña al nombre en la portada
    logo: PetImage;
    tagline: string;
    cover: PetImage;
    processTitle: string;
    process: readonly PetLabeledText[];
  };
  research: {
    head: PetChapterHead;
    problem: string;
    opportunity: PetLabeledText;
    method: PetLabeledText;
    benchmarkTitle: string;
    benchmarkFeatureLabel: string;
    competitors: readonly string[];
    // Logo de cada app, en el mismo orden que las columnas del benchmark
    competitorLogos: readonly PetCompetitorLogo[];
    benchmarkStates: Record<PetBenchmarkState, string>;
    benchmark: readonly PetBenchmarkRow[];
    findingsTitle: string;
    findings: readonly string[];
    // Versiones cortas para el mosaico de celular (máximo 3 líneas por card),
    // en el mismo orden
    shortFindings: readonly string[];
    shortFindingsOpportunity: string;
    // Espacios para fotos de mascotas dentro del collage de hallazgos
    findingsPhotos: readonly PetCollagePhoto[];
    // Retrato que cierra el collage, en el lugar de la flor
    findingsPortrait: PetImage;
    // Versión corta de la oportunidad para la tarjeta del collage
    findingsOpportunity: string;
  };
  user: {
    head: PetChapterHead;
    personaName: string;
    personaTags: readonly string[];
    personaBio: string;
    personaPhoto: PetImage;
    personaBlocks: readonly PetListBlock[];
    empathyTitle: string;
    empathy: readonly PetEmpathyBlock[];
    journeyTitle: string;
    journeyLabels: {
      emotion: string;
      opportunity: string;
    };
    journey: readonly PetJourneyStage[];
  };
  architecture: {
    head: PetChapterHead;
    // La solución antes de la estructura: propuesta de valor y lo que entra
    // en el MVP, una tarjeta por flujo del prototipo
    proposalTitle: string;
    proposal: string;
    mvpTitle: string;
    mvp: readonly PetLabeledText[];
    siteMapTitle: string;
    siteMapCenter: string;
    siteMap: readonly PetSiteGroup[];
    flowsTitle: string;
    flowsLead: string;
    flowsHint: string;
    // Rótulos de las flechas que salen de una decisión
    flowYes: string;
    flowNo: string;
    flows: readonly PetUserFlow[];
    flowsSwitchLabel: string;
    wireframesTitle: string;
    wireframesLead: string;
    wireframes: readonly PetWireframe[];
  };
  design: {
    // Un bloque por flujo, uno debajo del otro
    flowShows: readonly PetFlowShow[];
    flowShowLabels: PetFlowShowLabels;
    system: PetDesignSystem;
  };
};
