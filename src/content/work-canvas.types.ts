// Work como un archivo de diseño (referencia: Figma) en el que cada caso se
// «genera» con un prompt antes de abrirse.

// Cómo se dibuja el frame del caso: celular, web de escritorio o sistema
export type WorkFrameKind = 'app' | 'web' | 'ds';

export type WorkDevice = 'desktop' | 'tablet' | 'mobile';

// Posición y tamaño en el lienzo (en px del mundo)
export type WorkBox = {
  x: number;
  y: number;
  w: number;
  h: number;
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
  // Lo que se escribe en el prompt después del nombre
  brief: string;
  // Solo si el caso tiene una cifra real
  metric?: { value: string; label: string };
  // Tres colores de la marca del caso: primario, profundo y luz
  colors: readonly [WorkSwatch, WorkSwatch, WorkSwatch];
  frame: WorkBox;
  // Lo que dicen Ana y Leo sobre este caso (datos reales o reacciones)
  comments: readonly [string, string];
  isFeatured?: boolean;
  isInProgress?: boolean;
};

export type WorkSection = WorkBox & {
  label: string;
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

export type WorkCanvasCopy = {
  title: string;
  breadcrumb: string;
  casesCount: string;
  seenLabel: string;
  layersTitle: string;
  framesCount: string;
  layerGroups: readonly { label: string; slugs: readonly string[] }[];
  tools: {
    label: string;
    move: string;
    hand: string;
    comment: string;
    fit: string;
  };
  zoomIn: string;
  zoomOut: string;
  minimap: string;
  collaboratorsLabel: string;
  toggleCollaborators: string;
  hide: string;
  show: string;
  lock: string;
  unlock: string;
  locked: string;
  promptPlaceholder: string;
  promptVerb: string;
  generate: string;
  generating: string;
  done: string;
  draft: string;
  ready: string;
  rendering: string;
  featured: string;
  inProgress: string;
  panel: {
    summaryTitle: string;
    specsTitle: string;
    of: string;
    discard: string;
    featuredTag: string;
    stats: readonly { value: string; label: string }[];
    shortcuts: readonly { key: string; label: string }[];
    eyebrow: string;
    meta: { role: string; type: string; platform: string; category: string };
    devicesTitle: string;
    devices: Record<WorkDevice, string>;
    problemTitle: string;
    componentsTitle: string;
    componentsHint: string;
    locate: string;
    tokensTitle: string;
    tokensHint: string;
    copied: string;
    open: string;
    openKey: string;
  };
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
