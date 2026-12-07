// Work como un archivo de diseño (referencia: Figma) en el que cada caso se
// «genera» con un prompt antes de abrirse.

// Cómo se dibuja el frame del caso: celular, web de escritorio o sistema
export type WorkFrameKind = 'app' | 'web' | 'ds';

export type WorkDevice = 'desktop' | 'mobile';

// Posición y tamaño en el lienzo (en px del mundo)
export type WorkBox = {
  x: number;
  y: number;
  w: number;
  h: number;
};

// Una capa dentro de un frame, como en el panel de Capas de Figma. Su caja
// va en % del frame y sirve para marcarla sobre la card al pasar el cursor
export type WorkLayerKind = 'group' | 'text' | 'image' | 'instance' | 'shape';

export type WorkLayerNode = {
  name: string;
  kind: WorkLayerKind;
  box: WorkBox;
  children?: readonly WorkLayerNode[];
};

// Un bloque del wireframe del hero, en % del frame. Así se ve el borrador
// antes de generar: la estructura real del hero en cajas grises
export type WorkWireTone = 'title' | 'text' | 'image' | 'ui' | 'dot' | 'panel';

export type WorkWireBlock = {
  x: number;
  y: number;
  w: number;
  h: number;
  tone: WorkWireTone;
  // Nombre de la pieza en «Componentes»; varios bloques pueden compartirlo
  component?: string;
};

// Capturas del hero real del caso (scripts/capture-work-heroes.mjs)
export type WorkHero = {
  desktop: string;
  mobile: string;
  // Bloques del wireframe: en celular para apps, en escritorio para web
  wireframe: readonly WorkWireBlock[];
};

export type WorkSwatch = {
  name: string;
  hex: string;
};

export type WorkCase = {
  slug: string;
  number: string;
  name: string;
  category: string;
  kind: WorkFrameKind;
  devices: readonly WorkDevice[];
  role: string;
  type: string;
  platform: string;
  // La idea central del caso
  summary: string;
  // Lo que se va a encontrar al abrirlo: los capítulos del caso
  chapters: readonly string[];
  // Lo que se escribe en el prompt después del nombre
  brief: string;
  // Solo si el caso tiene una cifra real
  metric?: { value: string; label: string };
  // Tres colores de la marca del caso: primario, profundo y luz
  colors: readonly [WorkSwatch, WorkSwatch, WorkSwatch];
  frame: WorkBox;
  // El hero real del caso; Nodus aún no tiene
  hero?: WorkHero;
  // Tablero del prototipo navegable, si el caso lo tiene
  prototype?: string;
  // Lo que dicen Ana y Leo al pasar por el caso: invitan a verlo
  comments: readonly [string, string];
  isFeatured?: boolean;
  isInProgress?: boolean;
};

export type WorkSection = WorkBox & {
  label: string;
};

// Una página más del archivo, encima de los casos: «Sobre mí» dibujada como
// un frame web que lleva a About. No es un caso: no se genera ni se cuenta
export type WorkAboutFrame = {
  href: string;
  name: string;
  category: string;
  ariaLabel: string;
  frame: WorkBox;
  eyebrow: string;
  title: string;
  text: string;
  tags: readonly string[];
  photoLabel: string;
  action: string;
  // Lo que dicen Ana y Leo al pasar por «Sobre mí»
  comments: readonly [string, string];
};

// Conexión entre dos frames: «r» sale por la derecha, «b» por abajo
export type WorkLink = {
  from: number;
  to: number;
  side: 'r' | 'b';
};

export type WorkCollaborator = {
  id: string;
  name: string;
  initials: string;
  color: string;
};

export type WorkRailTool = {
  name: string;
  // Atajo de teclado, si lo tiene
  key?: string;
};

export type WorkCanvasCopy = {
  title: string;
  casesCount: string;
  layersTitle: string;
  framesCount: string;
  layerGroups: readonly { label: string; slugs: readonly string[] }[];
  // Herramientas junto al prompt (mover, mano, comentar) y el chat junto a
  // los avatares: cada una con su nombre y su atajo
  tools: {
    label: string;
    move: WorkRailTool;
    hand: WorkRailTool;
    comment: WorkRailTool;
    chat: WorkRailTool;
  };
  // Plegar y abrir el panel de Capas
  collapseLayers: string;
  expandLayers: string;
  zoomIn: string;
  zoomOut: string;
  collaboratorsLabel: string;
  toggleCollaborators: string;
  hide: string;
  show: string;
  lock: string;
  unlock: string;
  locked: string;
  promptPlaceholder: string;
  suggestCase: string;
  // Lo que escribe el prompt en la cascada de entrada
  cascadePrompt: string;
  // Cursor chat: ayuda de la burbuja y respuestas neutras de Ana y Leo
  chatPlaceholder: string;
  chatReplies: readonly string[];
  promptVerb: string;
  generate: string;
  generating: string;
  done: string;
  viewCase: string;
  draft: string;
  rendering: string;
  inProgress: string;
  panel: {
    summaryTitle: string;
    specsTitle: string;
    of: string;
    discard: string;
    featuredTag: string;
    stats: readonly { value: string; label: string }[];
    eyebrow: string;
    meta: { role: string; type: string; platform: string; category: string };
    devicesTitle: string;
    devices: Record<WorkDevice, string>;
    problemTitle: string;
    chaptersTitle: string;
    componentsTitle: string;
    componentsHint: string;
    locate: string;
    tokensTitle: string;
    tokensHint: string;
    copied: string;
    open: string;
    openKey: string;
  };
  // Panel derecho al estilo de Figma: barra de arriba y la «página» que se
  // ve cuando no hay nada seleccionado
  file: WorkFileCopy;
  toasts: {
    ready: string;
    allSeen: string;
    commentPublished: string;
    componentLocated: string;
    collaboratorsOn: string;
    collaboratorsOff: string;
  };
  commentPlaceholder: string;
  commentLabel: string;
  you: string;
  watching: string;
  specsReady: string;
  mobileHint: string;
  shortcutsTitle: string;
  layerShortcuts: readonly { key: string; label: string }[];
};

// Píldora del modo presentación: flota en cada caso abierto desde Work
export type WorkPresentationCopy = {
  back: string;
  backLabel: string;
  // En celular la vuelta es solo una flecha: sin tecla Esc que mencionar
  backShortLabel: string;
  you: string;
  progressLabel: string;
};

export type WorkLinkTarget = { label: string; href: string };

export type WorkFileCopy = {
  avatar: string;
  avatarLabel: string;
  present: string;
  share: string;
  shareTitle: string;
  email: string;
  emailLabel: string;
  linkedinProfile: string;
  whatsapp: { label: string; href: string };
  whatsappAction: string;
  // Enlaces opcionales: aparecen cuando tienen dirección real
  linkedin: WorkLinkTarget;
  cv: WorkLinkTarget;
  tabs: { design: string; prototype: string };
  // Botón de la barra flotante que abre los datos del archivo (la «página»)
  fileMenu: string;
  zoomMenu: { zoomIn: string; zoomOut: string; fit: string };
  pageTitle: string;
  fileName: string;
  about: string;
  background: string;
  backgroundHex: string;
  featuredTitle: string;
  variablesTitle: string;
  stylesTitle: string;
  colorsLabel: string;
  textLabel: string;
  colors: readonly WorkSwatch[];
  fonts: readonly { name: string; use: string; family: 'sans' | 'serif' }[];
  exportTitle: string;
  prototypeTitle: string;
  prototypeOpen: string;
  prototypeText: string;
  prototypeEmpty: string;
  prototypeIdle: string;
};
