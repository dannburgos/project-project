import type {
  WorkCanvasCopy,
  WorkCase,
  WorkCollaborator,
  WorkLink,
  WorkSection
} from '@/content/work-canvas.types';

// Tamaño del lienzo (mundo) en el que viven los frames
export const WORK_WORLD = { w: 1560, h: 1000 } as const;

// Los casos reales del portafolio como frames del archivo. Los datos salen de
// cada caso; la cifra solo aparece cuando el caso tiene una real.
export const workCases: readonly WorkCase[] = [
  {
    slug: 'planti',
    number: '01',
    name: 'Planti',
    category: 'Estilo de vida · App',
    kind: 'app',
    devices: ['mobile'],
    role: 'Product Designer · UX/UI',
    type: 'Proyecto conceptual',
    platform: 'App móvil',
    summary: 'Saber qué necesita tu planta es fácil. Recordarlo, no.',
    brief: 'app móvil que recuerda el cuidado de cada planta',
    colors: [
      { name: 'Grass', hex: '#678E35' },
      { name: 'Forest', hex: '#23330E' },
      { name: 'Dew', hex: '#EEF4E2' }
    ],
    frame: { x: 90, y: 150, w: 170, h: 368 },
    comments: [
      'Recordar el riego es el verdadero problema',
      'Los flujos ya están en el prototipo'
    ]
  },
  {
    slug: 'petride',
    number: '02',
    name: 'PetRide',
    category: 'Movilidad · App',
    kind: 'app',
    devices: ['mobile'],
    role: 'Product Designer · UX/UI',
    type: 'Proyecto conceptual',
    platform: 'App móvil',
    summary: 'Moverte con tu mascota sin preguntar si la aceptan.',
    brief: 'app de transporte para viajar con mascotas',
    colors: [
      { name: 'Indigo', hex: '#4849E8' },
      { name: 'Night', hex: '#0B0C24' },
      { name: 'Lime', hex: '#DDF344' }
    ],
    frame: { x: 300, y: 150, w: 170, h: 368 },
    comments: [
      'Pedir el viaje sin preguntar si aceptan la mascota',
      'Los dos flujos clave ya se pueden navegar'
    ]
  },
  {
    slug: 'sonopizza',
    number: '03',
    name: 'Sonopizza',
    category: 'Comida · App',
    kind: 'app',
    devices: ['mobile'],
    role: 'Product Designer',
    type: 'Proyecto conceptual',
    platform: 'App móvil',
    summary: 'Pedir pizza debería ser tan fácil como antojarse.',
    brief: 'rediseño de la app para pedir pizza',
    colors: [
      { name: 'Bright Orange', hex: '#FF5A00' },
      { name: 'Navy Blue', hex: '#002B8F' },
      { name: 'Off White', hex: '#F4F4F4' }
    ],
    frame: { x: 510, y: 150, w: 170, h: 368 },
    comments: [
      'El precio cambia en vivo al personalizar',
      'Nueve pantallas clave en el tablero'
    ]
  },
  {
    slug: 'toyota',
    number: '04',
    name: 'Toyota',
    category: 'Automotriz · Web',
    kind: 'web',
    devices: ['desktop'],
    role: 'Product Designer · End-to-end',
    type: 'Concepto independiente',
    platform: 'Web desktop',
    summary: 'De elegir un modelo a descubrir el vehículo adecuado.',
    brief: 'rediseño de la web para descubrir el vehículo adecuado',
    colors: [
      { name: 'Toyota Red', hex: '#EB0A1E' },
      { name: 'Deep', hex: '#3A0509' },
      { name: 'Light', hex: '#FFE5E7' }
    ],
    frame: { x: 1030, y: 150, w: 440, h: 275 },
    comments: [
      'Cuatro preguntas llevan al vehículo',
      'Trece pantallas listas en el prototipo'
    ]
  },
  {
    slug: 'qubo-pulso',
    number: '05',
    name: 'Pulso by Qubo Bank',
    category: 'Fintech · App',
    kind: 'app',
    devices: ['mobile'],
    role: 'Product Designer',
    type: 'Proyecto conceptual',
    platform: 'App del comercio',
    summary: 'El crédito que late con tu tienda.',
    brief: 'crédito para microcomercios que se paga con cada venta',
    metric: {
      value: '81,2%',
      label: 'de los micronegocios no le pide crédito al banco'
    },
    colors: [
      { name: 'Menta', hex: '#55D396' },
      { name: 'Negro', hex: '#040605' },
      { name: 'Verde', hex: '#169A50' }
    ],
    frame: { x: 720, y: 150, w: 170, h: 368 },
    comments: [
      'El punto de partida: el 81,2% no pide crédito',
      'Se paga con el 8% de cada venta'
    ],
    isFeatured: true
  },
  {
    slug: 'design-system',
    number: '06',
    name: 'Sistema de diseño',
    category: 'Design System',
    kind: 'ds',
    devices: ['desktop', 'tablet', 'mobile'],
    role: 'Product Designer',
    type: 'Proyecto de ejemplo',
    platform: 'Web y móvil',
    summary: 'Una sola fuente de verdad para diseñar y construir.',
    brief: 'sistema de diseño para un producto digital',
    colors: [
      { name: 'Señal', hex: '#FFD23F' },
      { name: 'Tinta', hex: '#161615' },
      { name: 'Hueso', hex: '#F2F2EE' }
    ],
    frame: { x: 1030, y: 640, w: 440, h: 275 },
    comments: ['Una sola fuente de verdad', 'Tokens listos para construir']
  },
  {
    slug: 'nodus',
    number: '07',
    name: 'Nodus',
    category: 'En proceso',
    kind: 'web',
    devices: ['desktop'],
    role: 'Product Designer',
    type: 'En proceso',
    platform: 'Por definir',
    summary: 'Un caso nuevo que está tomando forma.',
    brief: 'el caso que está tomando forma',
    colors: [
      { name: 'Violeta', hex: '#8B5CF6' },
      { name: 'Profundo', hex: '#2A1458' },
      { name: 'Luz', hex: '#EDE6FF' }
    ],
    frame: { x: 90, y: 720, w: 400, h: 250 },
    comments: ['Me gusta hacia dónde va', 'Pendiente de definir'],
    isInProgress: true
  }
];

export const workSections: readonly WorkSection[] = [
  { label: 'Apps · Mobile', x: 40, y: 80, w: 900, h: 520 },
  { label: 'Web · Desktop', x: 980, y: 80, w: 540, h: 420 },
  { label: 'Sistemas', x: 980, y: 570, w: 540, h: 400 },
  { label: 'En proceso', x: 40, y: 660, w: 900, h: 310 }
];

export const workLinks: readonly WorkLink[] = [
  { from: 0, to: 1, side: 'r' },
  { from: 3, to: 5, side: 'b' }
];

export const workCollaborators: readonly [WorkCollaborator, WorkCollaborator] =
  [
    { id: 'ana', name: 'Ana · PM', initials: 'AN', color: '#9747FF' },
    { id: 'leo', name: 'Leo · Dev', initials: 'LE', color: '#14AE5C' }
  ];

// Piezas de cada tipo de frame que se pueden ubicar desde el panel
export const workComponents: Record<
  WorkCase['kind'],
  readonly { part: 'nav' | 'hero' | 'row'; label: string }[]
> = {
  app: [
    { part: 'nav', label: 'Header / App' },
    { part: 'hero', label: 'Card / Destacada' },
    { part: 'row', label: 'TabBar / Principal' }
  ],
  web: [
    { part: 'nav', label: 'Nav / Superior' },
    { part: 'hero', label: 'Hero / Media' },
    { part: 'row', label: 'Card / Producto ×3' }
  ],
  ds: [
    { part: 'nav', label: 'Header / Docs' },
    { part: 'row', label: 'Button / Grupo' },
    { part: 'hero', label: 'Color / Paleta' }
  ]
};

export const workCanvasCopy: WorkCanvasCopy = {
  title: 'Work',
  breadcrumb: 'Work',
  casesCount: '07 casos',
  seenLabel: 'vistos',
  layersTitle: 'Capas',
  framesCount: '7 frames',
  layerGroups: [
    {
      label: 'Apps · Mobile',
      slugs: ['planti', 'petride', 'sonopizza', 'qubo-pulso']
    },
    { label: 'Web · Desktop', slugs: ['toyota'] },
    { label: 'Sistemas', slugs: ['design-system'] },
    { label: 'En proceso', slugs: ['nodus'] }
  ],
  tools: {
    label: 'Herramientas',
    move: 'Mover · V',
    hand: 'Mano · H o Espacio',
    comment: 'Comentar · C',
    fit: 'Ajustar · 0'
  },
  zoomIn: 'Acercar',
  zoomOut: 'Alejar',
  minimap: 'Minimapa',
  collaboratorsLabel: 'Personas en el archivo',
  toggleCollaborators: 'Mostrar u ocultar colaboradores',
  hide: 'Ocultar',
  show: 'Mostrar',
  lock: 'Bloquear',
  unlock: 'Desbloquear',
  locked: 'Capa bloqueada · desbloquéala en Capas',
  promptPlaceholder: 'Haz clic en un caso para generarlo…',
  promptVerb: 'Genera el caso',
  generate: 'Generar',
  generating: 'Generando',
  done: 'Listo',
  draft: 'Borrador',
  ready: 'Listo ✓',
  rendering: 'Renderizando',
  featured: 'Nuevo',
  inProgress: 'En proceso',
  panel: {
    summaryTitle: 'Resumen',
    specsTitle: 'Specs del caso',
    of: 'de 7',
    discard: 'Descartar selección',
    featuredTag: 'Caso más reciente',
    stats: [
      { value: '07', label: 'casos de producto' },
      { value: '04', label: 'apps móviles' },
      { value: '01', label: 'sistema de diseño' }
    ],
    shortcuts: [
      { key: 'V', label: 'Mover' },
      { key: 'H', label: 'Mano' },
      { key: 'C', label: 'Comentar' },
      { key: '0', label: 'Ajustar' },
      { key: '⌘ + rueda', label: 'Zoom' },
      { key: 'Alt', label: 'Distancias' }
    ],
    eyebrow: 'Caso',
    meta: {
      role: 'Rol',
      type: 'Tipo',
      platform: 'Plataforma',
      category: 'Categoría'
    },
    devicesTitle: 'Dispositivos',
    devices: { desktop: 'Desktop', tablet: 'Tablet', mobile: 'Mobile' },
    problemTitle: 'La idea',
    componentsTitle: 'Componentes',
    componentsHint: 'pasa el cursor para ubicar',
    locate: 'Ubicar',
    tokensTitle: 'Colores de la marca',
    tokensHint: 'clic para copiar',
    copied: 'Copiado',
    open: 'Abrir caso',
    openKey: 'Enter'
  },
  toasts: {
    ready: 'Specs listas · Enter o «Abrir caso»',
    allSeen: 'Viste los 7 casos. Gracias por recorrerlos',
    commentPublished: 'Comentario publicado',
    componentLocated: 'Componente ubicado',
    collaboratorsOn: 'Colaboradores visibles',
    collaboratorsOff: 'Colaboradores ocultos'
  },
  commentPlaceholder: 'Escribe un comentario y presiona Enter',
  commentLabel: 'Comentario',
  you: 'Tú',
  watching: 'Mirando…',
  specsReady: 'Specs listas ✓',
  mobileHint: 'Toca un caso para generarlo',
  shortcutsTitle: 'Atajos',
  layerShortcuts: [
    { key: 'Tab', label: 'Navegar frames' },
    { key: 'Enter', label: 'Generar / abrir' },
    { key: 'Esc', label: 'Cancelar' },
    { key: 'Alt', label: 'Distancias' }
  ]
};
