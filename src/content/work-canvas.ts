import { siteContent } from '@/content/site';
import type {
  WorkAboutFrame,
  WorkPresentationCopy,
  WorkCanvasCopy,
  WorkCase,
  WorkCollaborator,
  WorkLink,
  WorkSection
} from '@/content/work-canvas.types';

// Tamaño del lienzo (mundo) en el que viven los frames
export const WORK_WORLD = { w: 1560, h: 1370 } as const;

// Los casos reales del portafolio como frames del archivo. Los datos salen de
// cada caso; la cifra solo aparece cuando el caso tiene una real.
// Los capítulos («Lo que vas a encontrar») son los mismos de cada caso en
// src/content/cases/; si cambian allá, se actualizan aquí
export const workCases: readonly WorkCase[] = [
  {
    slug: 'planti',
    prototype: '/prototypes/planti',
    number: '01',
    name: 'Planti',
    category: 'Estilo de vida · App',
    kind: 'app',
    devices: ['mobile'],
    role: 'Product Designer',
    type: 'Proyecto conceptual',
    platform: 'App móvil',
    summary: 'Saber qué necesita tu planta es fácil. Recordarlo, no.',
    brief: 'app móvil que recuerda el cuidado de cada planta',
    colors: [
      { name: 'Grass', hex: '#678E35' },
      { name: 'Forest', hex: '#23330E' },
      { name: 'Dew', hex: '#EEF4E2' }
    ],
    chapters: [
      'Introducción',
      'Problema',
      'Usuario',
      'Benchmark',
      'Concepto',
      'Sistema de diseño',
      'Flujos',
      'Prototipo'
    ],
    frame: { x: 90, y: 520, w: 170, h: 368 },
    hero: {
      desktop: '/work/heroes/planti-desktop.jpg',
      mobile: '/work/heroes/planti-mobile.jpg',
      wireframe: [
        { x: 4, y: 2, w: 26, h: 5, tone: 'ui' },
        { x: 84, y: 2.5, w: 12, h: 5.5, tone: 'dot' },
        {
          x: 8,
          y: 9.5,
          w: 84,
          h: 1,
          tone: 'ui',
          component: 'Progreso / Capítulos'
        },
        {
          x: 8,
          y: 13,
          w: 88,
          h: 50,
          tone: 'image',
          component: 'Imagen / Hero'
        },
        {
          x: 8,
          y: 68,
          w: 52,
          h: 8,
          tone: 'title',
          component: 'Título / Marca'
        },
        { x: 8, y: 79, w: 88, h: 3, tone: 'text', component: 'Texto / Intro' },
        { x: 8, y: 83.5, w: 30, h: 3, tone: 'text', component: 'Texto / Intro' }
      ]
    },
    comments: [
      'Mira este proyecto',
      'Ve Planti, su prototipo ya se puede recorrer'
    ]
  },
  {
    slug: 'petride',
    prototype: '/prototypes/petride/board',
    number: '02',
    name: 'PetRide',
    category: 'Movilidad · App',
    kind: 'app',
    devices: ['mobile'],
    role: 'Product Designer',
    type: 'Proyecto conceptual',
    platform: 'App móvil',
    summary: 'Moverte con tu mascota sin preguntar si la aceptan.',
    brief: 'app de transporte para viajar con mascotas',
    colors: [
      { name: 'Indigo', hex: '#4849E8' },
      { name: 'Night', hex: '#0B0C24' },
      { name: 'Lime', hex: '#DDF344' }
    ],
    chapters: [
      'Introducción',
      'Investigación',
      'Usuario',
      'Arquitectura',
      'Diseño'
    ],
    frame: { x: 300, y: 520, w: 170, h: 368 },
    hero: {
      desktop: '/work/heroes/petride-desktop.jpg',
      mobile: '/work/heroes/petride-mobile.jpg',
      wireframe: [
        { x: 4, y: 2, w: 26, h: 5, tone: 'ui' },
        { x: 84, y: 2.5, w: 12, h: 5.5, tone: 'dot' },
        { x: 16, y: 13, w: 22, h: 11, tone: 'dot', component: 'Logo / App' },
        {
          x: 16,
          y: 27,
          w: 66,
          h: 8,
          tone: 'title',
          component: 'Título / Marca'
        },
        {
          x: 16,
          y: 38,
          w: 78,
          h: 2.2,
          tone: 'text',
          component: 'Texto / Intro'
        },
        {
          x: 16,
          y: 42,
          w: 76,
          h: 2.2,
          tone: 'text',
          component: 'Texto / Intro'
        },
        {
          x: 16,
          y: 46,
          w: 52,
          h: 2.2,
          tone: 'text',
          component: 'Texto / Intro'
        },
        {
          x: 20,
          y: 60,
          w: 76,
          h: 40,
          tone: 'image',
          component: 'Imagen / Portada'
        }
      ]
    },
    comments: [
      'Échale un ojo a PetRide: viajar con tu mascota',
      'Entra a ver este caso'
    ]
  },
  {
    slug: 'sonopizza',
    prototype: '/prototypes/sonopizza/board',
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
    chapters: [
      'Introducción',
      'El reto',
      'Lo que encontramos',
      'La experiencia propuesta',
      'Sistema de diseño',
      'El producto en acción'
    ],
    frame: { x: 510, y: 520, w: 170, h: 368 },
    hero: {
      desktop: '/work/heroes/sonopizza-desktop.jpg',
      mobile: '/work/heroes/sonopizza-mobile.jpg',
      wireframe: [
        { x: 4, y: 2, w: 26, h: 5, tone: 'ui' },
        { x: 84, y: 2.5, w: 12, h: 5.5, tone: 'dot' },
        { x: 8, y: 9.5, w: 84, h: 1, tone: 'ui' },
        {
          x: 8,
          y: 13,
          w: 62,
          h: 8,
          tone: 'title',
          component: 'Título / Marca'
        },
        {
          x: 8,
          y: 22,
          w: 62,
          h: 8,
          tone: 'title',
          component: 'Título / Marca'
        },
        { x: 8, y: 34, w: 42, h: 3, tone: 'text', component: 'Texto / Intro' },
        { x: 8, y: 38, w: 42, h: 3, tone: 'text', component: 'Texto / Intro' },
        { x: 8, y: 42, w: 42, h: 3, tone: 'text', component: 'Texto / Intro' },
        { x: 8, y: 46, w: 30, h: 3, tone: 'text', component: 'Texto / Intro' },
        { x: 8, y: 51, w: 62, h: 0.6, tone: 'ui' },
        { x: 8, y: 54, w: 16, h: 1.4, tone: 'ui', component: 'Ficha / Datos' },
        {
          x: 8,
          y: 57,
          w: 30,
          h: 2.2,
          tone: 'text',
          component: 'Ficha / Datos'
        },
        {
          x: 8,
          y: 60,
          w: 30,
          h: 2.2,
          tone: 'text',
          component: 'Ficha / Datos'
        },
        { x: 8, y: 66, w: 20, h: 1.4, tone: 'ui', component: 'Ficha / Datos' },
        {
          x: 8,
          y: 69,
          w: 22,
          h: 2.2,
          tone: 'text',
          component: 'Ficha / Datos'
        },
        { x: 8, y: 75, w: 14, h: 1.4, tone: 'ui', component: 'Ficha / Datos' },
        {
          x: 8,
          y: 78,
          w: 36,
          h: 2.2,
          tone: 'text',
          component: 'Ficha / Datos'
        },
        {
          x: 8,
          y: 81,
          w: 30,
          h: 2.2,
          tone: 'text',
          component: 'Ficha / Datos'
        },
        {
          x: 8,
          y: 89,
          w: 44,
          h: 14,
          tone: 'dot',
          component: 'Mascota / Ilustración'
        }
      ]
    },
    comments: [
      'Haz clic y mira el proyecto',
      'Ve Sonopizza: el precio cambia en vivo'
    ]
  },
  {
    slug: 'toyota',
    prototype: '/prototypes/toyota/board',
    number: '04',
    name: 'Toyota',
    category: 'Automotriz · Web',
    kind: 'web',
    devices: ['desktop'],
    role: 'Product Designer',
    type: 'Concepto independiente',
    platform: 'Web desktop',
    summary: 'De elegir un modelo a descubrir el vehículo adecuado.',
    brief: 'rediseño de la web para descubrir el vehículo adecuado',
    colors: [
      { name: 'Toyota Red', hex: '#EB0A1E' },
      { name: 'Deep', hex: '#3A0509' },
      { name: 'Light', hex: '#FFE5E7' }
    ],
    chapters: [
      'Contexto',
      'Descubrimiento',
      'Estrategia',
      'Producto',
      'Validación'
    ],
    frame: { x: 1030, y: 520, w: 440, h: 275 },
    hero: {
      desktop: '/work/heroes/toyota-desktop.jpg',
      mobile: '/work/heroes/toyota-mobile.jpg',
      wireframe: [
        { x: 4, y: 3, w: 9, h: 5, tone: 'ui' },
        { x: 37, y: 2.5, w: 26, h: 5.5, tone: 'ui' },
        { x: 78, y: 2.5, w: 18, h: 5.5, tone: 'ui' },
        {
          x: 32,
          y: 20,
          w: 36,
          h: 60,
          tone: 'image',
          component: 'Imagen / Hero'
        },
        {
          x: 4.5,
          y: 24,
          w: 22,
          h: 6,
          tone: 'title',
          component: 'Título / Hero'
        },
        {
          x: 27.5,
          y: 26,
          w: 5,
          h: 1.5,
          tone: 'ui',
          component: 'Título / Hero'
        },
        {
          x: 4.5,
          y: 32,
          w: 48,
          h: 6,
          tone: 'title',
          component: 'Título / Hero'
        },
        { x: 69, y: 67, w: 26, h: 2, tone: 'text', component: 'Texto / Intro' },
        { x: 69, y: 71, w: 25, h: 2, tone: 'text', component: 'Texto / Intro' },
        { x: 69, y: 75, w: 22, h: 2, tone: 'text', component: 'Texto / Intro' },
        {
          x: 46,
          y: 80,
          w: 8,
          h: 5,
          tone: 'dot',
          component: 'Velocímetro / Scroll'
        },
        {
          x: 44,
          y: 87,
          w: 12,
          h: 1.4,
          tone: 'ui',
          component: 'Velocímetro / Scroll'
        },
        { x: 93, y: 87, w: 5, h: 4, tone: 'ui' },
        { x: 0, y: 97, w: 100, h: 0.6, tone: 'ui' }
      ]
    },
    comments: ['Ve Toyota: cuatro preguntas y llegas', 'Mira cómo quedó este']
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
    chapters: [
      'Contexto',
      'Problema',
      'Research',
      'Usuario',
      'Estrategia',
      'User flow',
      'Sistema',
      'Prototipo'
    ],
    frame: { x: 720, y: 520, w: 170, h: 368 },
    hero: {
      desktop: '/work/heroes/qubo-pulso-desktop.jpg',
      mobile: '/work/heroes/qubo-pulso-mobile.jpg',
      wireframe: [
        { x: 4, y: 2, w: 26, h: 5, tone: 'ui' },
        { x: 84, y: 2.5, w: 12, h: 5.5, tone: 'dot' },
        { x: 7, y: 14, w: 45, h: 1.4, tone: 'ui' },
        {
          x: 7,
          y: 18,
          w: 54,
          h: 7,
          tone: 'title',
          component: 'Título / Marca'
        },
        {
          x: 7,
          y: 28,
          w: 40,
          h: 3.4,
          tone: 'text',
          component: 'Título / Marca'
        },
        { x: 7, y: 35, w: 86, h: 2.2, tone: 'text' },
        { x: 7, y: 39, w: 70, h: 2.2, tone: 'text' },
        { x: 7, y: 46, w: 20, h: 2, tone: 'ui', component: 'Ficha / Créditos' },
        {
          x: 7,
          y: 49,
          w: 36,
          h: 2,
          tone: 'text',
          component: 'Ficha / Créditos'
        },
        {
          x: 53,
          y: 46,
          w: 20,
          h: 2,
          tone: 'ui',
          component: 'Ficha / Créditos'
        },
        {
          x: 53,
          y: 49,
          w: 30,
          h: 2,
          tone: 'text',
          component: 'Ficha / Créditos'
        },
        {
          x: 53,
          y: 52,
          w: 20,
          h: 2,
          tone: 'text',
          component: 'Ficha / Créditos'
        },
        { x: 7, y: 58, w: 28, h: 2, tone: 'ui', component: 'Ficha / Créditos' },
        {
          x: 7,
          y: 61,
          w: 40,
          h: 2,
          tone: 'text',
          component: 'Ficha / Créditos'
        },
        {
          x: 53,
          y: 58,
          w: 30,
          h: 2,
          tone: 'ui',
          component: 'Ficha / Créditos'
        },
        {
          x: 53,
          y: 61,
          w: 34,
          h: 2,
          tone: 'text',
          component: 'Ficha / Créditos'
        },
        { x: 7, y: 70, w: 86, h: 32, tone: 'image', component: 'Imagen / Hero' }
      ]
    },
    comments: [
      'Empieza por Pulso, es el destacado',
      'Ve el proyecto completo aquí'
    ],
    isFeatured: true
  },
  {
    slug: 'design-system',
    number: '06',
    name: 'Sistema de diseño',
    category: 'Sistemas · Web y móvil',
    kind: 'ds',
    devices: ['desktop', 'mobile'],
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
    chapters: [
      'Color',
      'Voz y tono',
      'Tipografía',
      'Iconografía',
      'Espaciado y grilla',
      'Componentes',
      'Motion',
      'Accesibilidad'
    ],
    frame: { x: 1030, y: 1010, w: 440, h: 275 },
    hero: {
      desktop: '/work/heroes/design-system-desktop.jpg',
      mobile: '/work/heroes/design-system-mobile.jpg',
      wireframe: [
        { x: 4, y: 3, w: 9, h: 5, tone: 'ui' },
        { x: 37, y: 2.5, w: 26, h: 5.5, tone: 'ui' },
        { x: 78, y: 2.5, w: 18, h: 5.5, tone: 'ui' },
        {
          x: 26.5,
          y: 11.5,
          w: 47,
          h: 83,
          tone: 'panel',
          component: 'Panel / Portada'
        },
        { x: 30, y: 16.5, w: 10, h: 1.6, tone: 'ui' },
        {
          x: 30,
          y: 21,
          w: 38,
          h: 5.5,
          tone: 'title',
          component: 'Título / Hero'
        },
        {
          x: 30,
          y: 28,
          w: 38,
          h: 5.5,
          tone: 'title',
          component: 'Título / Hero'
        },
        {
          x: 30,
          y: 35,
          w: 20,
          h: 5.5,
          tone: 'title',
          component: 'Título / Hero'
        },
        { x: 30, y: 86, w: 3, h: 3, tone: 'ui', component: 'Marca / DS' },
        { x: 44, y: 95, w: 12, h: 1.4, tone: 'ui' },
        { x: 0, y: 85, w: 4, h: 15, tone: 'ui' }
      ]
    },
    comments: ['Este proyecto está listo para verse', 'Échale un ojo a este']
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
    chapters: [],
    frame: { x: 90, y: 1090, w: 400, h: 250 },
    comments: ['Me gusta hacia dónde va', 'Pendiente de definir'],
    isInProgress: true
  }
];

// La presentación que antes vivía en el Home (rol, frase principal y a qué
// se dedica), como una página más del archivo que lleva a About
export const workAbout: WorkAboutFrame = {
  href: '/about',
  name: 'Sobre mí',
  category: 'Página · Web',
  ariaLabel: 'Abrir la página Sobre mí',
  frame: { x: 90, y: 150, w: 400, h: 250 },
  eyebrow: 'UX/UI & Product Designer',
  title: 'Diseño productos que parten de entender el problema.',
  text: 'He diseñado para fintech, e-commerce y agencias: de la investigación y los flujos al prototipo, los sistemas de diseño y el trabajo con desarrollo, con IA integrada al proceso.',
  tags: [
    'Fintech',
    'E-commerce',
    'Agencias',
    'Con desarrollo',
    'IA en el proceso'
  ],
  photoLabel: siteContent.about.hello.photoLabel,
  action: 'Abrir About',
  comments: ['Ve quién diseñó todo esto', 'Mira este perfil']
};

export const workSections: readonly WorkSection[] = [
  { label: 'Sobre mí', x: 40, y: 80, w: 500, h: 330 },
  { label: 'Apps · Mobile', x: 40, y: 450, w: 900, h: 520 },
  { label: 'Web · Desktop', x: 980, y: 450, w: 540, h: 420 },
  { label: 'Sistemas', x: 980, y: 940, w: 540, h: 400 },
  { label: 'En proceso', x: 40, y: 1030, w: 900, h: 310 }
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
    move: { name: 'Mover', key: 'V' },
    hand: { name: 'Mano', key: 'H' },
    comment: { name: 'Comentar', key: 'C' },
    chat: { name: 'Chat', key: '/' }
  },
  collapseLayers: 'Plegar capas',
  expandLayers: 'Abrir capas',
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
  cascadePrompt: 'Genera los casos del archivo con su diseño final',
  chatPlaceholder: 'Di algo…',
  chatReplies: ['¡Hola!', 'Te leo', 'Buena idea', 'De acuerdo', 'Lo miro'],
  promptVerb: 'Genera el caso',
  generate: 'Generar',
  generating: 'Generando',
  done: 'Listo',
  // El botón del prompt cuando un caso ya está generado: lo abre
  viewCase: 'Ver caso',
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
    eyebrow: 'Caso',
    meta: {
      role: 'Rol',
      type: 'Tipo',
      platform: 'Plataforma',
      category: 'Categoría'
    },
    devicesTitle: 'Dispositivos',
    devices: { desktop: 'Desktop', mobile: 'Mobile' },
    problemTitle: 'La idea',
    chaptersTitle: 'Lo que vas a encontrar',
    componentsTitle: 'Componentes',
    componentsHint: 'pasa el cursor para ubicar',
    locate: 'Ubicar',
    tokensTitle: 'Colores de la marca',
    tokensHint: 'clic para copiar',
    copied: 'Copiado',
    open: 'Ver caso',
    openKey: 'Enter'
  },
  file: {
    avatar: 'D',
    avatarLabel: 'Daniela Burgos',
    present: 'Presentar el caso',
    share: 'Compartir',
    shareTitle: 'Trabajemos juntos',
    email: siteContent.closingContact.email,
    copyEmail: 'Copiar correo',
    emailCopied: 'Correo copiado',
    linkedin: siteContent.closingContact.linkedin,
    cv: siteContent.closingContact.cv,
    tabs: { design: 'Diseño', prototype: 'Prototipo' },
    fileMenu: 'Archivo',
    zoomMenu: {
      zoomIn: 'Acercar',
      zoomOut: 'Alejar',
      fit: 'Ajustar a la pantalla'
    },
    pageTitle: 'Página',
    fileName: 'Work',
    about:
      'Portafolio de Daniela Burgos · Product Designer. Convierto problemas reales en productos claros, útiles y con una idea detrás.',
    background: 'Fondo',
    backgroundHex: 'F5F5F5',
    featuredTitle: 'Caso destacado',
    variablesTitle: 'Variables',
    stylesTitle: 'Estilos locales',
    colorsLabel: 'Colores',
    textLabel: 'Texto',
    colors: [
      { name: 'Ámbar', hex: '#FFB067' },
      { name: 'Naranja', hex: '#FF7A2F' },
      { name: 'Llama', hex: '#F2541B' },
      { name: 'Brasa', hex: '#C2410C' },
      { name: 'Tinta', hex: '#160803' }
    ],
    fonts: [
      { name: 'Geist', use: 'Interfaz y textos', family: 'sans' },
      { name: 'Playfair Display', use: 'Títulos editoriales', family: 'serif' }
    ],
    exportTitle: 'Exportar',
    prototypeTitle: 'Prototipo navegable',
    prototypeOpen: 'Abrir prototipo',
    prototypeText:
      'El tablero con las pantallas y los flujos del caso, para recorrerlos.',
    prototypeEmpty:
      'Este caso no tiene prototipo navegable; su recorrido está en el caso.',
    prototypeIdle: 'Selecciona un caso para ver su prototipo.'
  },
  toasts: {
    ready: 'Ficha lista · Enter o «Ver caso»',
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
    { key: '/', label: 'Chat' }
  ]
};

export const workPresentationCopy: WorkPresentationCopy = {
  back: 'Archivo',
  backLabel: 'Volver al archivo de Work (Esc)',
  you: 'Tú',
  progressLabel: 'Avance del caso'
};
