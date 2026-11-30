// Contenido de ejemplo del prototipo. Todo el texto del sitio vive aquí,
// separado de los componentes, para poder cambiarlo sin tocar el diseño.
// Salvo Trayectoria (ver journey.ts) y la presentación del Home, todo es
// contenido de ejemplo. La presentación del Home es el borrador elegido por
// Dann (dirección "problema → concepto"); se puede afinar. El correo del
// cierre de contacto sale del CV de Dann.

export const siteContent = {
  brand: 'Daniela Burgos',
  prototypeNotice: 'Prototipo · contenido de ejemplo',
  // "description" solo se muestra en el menú móvil, para que quede claro a
  // dónde lleva cada opción.
  navigation: [
    { label: 'Home', href: '/', description: 'Inicio y presentación.' },
    {
      label: 'Work',
      href: '/work',
      description: 'Proyectos y casos de estudio.'
    },
    {
      label: 'About',
      href: '/about',
      description: 'Herramientas, resumen del CV y skills.'
    },
    {
      label: 'Trayectoria',
      href: '/journey',
      description: 'Experiencia, estudios y CV.'
    }
  ],
  menu: {
    open: 'Abrir menú',
    close: 'Cerrar menú',
    title: 'Menú'
  },
  home: {
    role: 'UX/UI & Product Designer',
    title: 'Diseño productos que parten de entender el problema.',
    // Borrador anterior de la presentación; el Home ahora usa "presentation".
    lead: 'Conecto lo que necesitan las personas con los objetivos del negocio y lo que la tecnología permite, y lo convierto en soluciones con una idea propia.',
    // Módulo 1: portada a pantalla completa (referencia: midu.design).
    cover: {
      word: 'texto aquí',
      scrollHint: 'Desplázate para explorar'
    },
    // Módulo 2: frase grande y presentación. En "about", lo que lleva
    // isKey se resalta (el resto va en gris).
    presentation: {
      statement:
        'Convierto problemas reales en productos claros, útiles y con una idea detrás.',
      about: [
        { text: 'Sobre mí.', isKey: true },
        {
          text: 'Soy diseñadora UX/UI con mirada de producto. Antes de abrir Figma, pregunto: quién lo va a usar, qué necesita el negocio y qué se puede construir.'
        },
        {
          text: 'El resultado: experiencias claras, que se pueden construir y que cumplen su propósito.',
          isKey: true
        }
      ],
      secondary:
        'He diseñado para fintech, e-commerce y agencias: de la investigación y los flujos al prototipo, los sistemas de diseño y el trabajo con desarrollo, con IA integrada al proceso.',
      action: { label: 'Ver mi trayectoria', href: '/journey' }
    },
    // Módulo 3: bloque de proyectos. Tres tarjetas que juntas forman un solo
    // rectángulo (ley de cierre) y un botón que lleva a Work.
    projects: {
      count: 3,
      cta: { label: 'Ver todo mi trabajo', href: '/work' }
    },
    // Módulo 4: espacio de imagen a pantalla completa, de borde a borde. El
    // recurso (imagen, video o animación) se define después.
    mediaModule: {
      number: 4,
      title: 'Imagen a pantalla completa',
      note: 'Aquí irá una imagen, un video o una animación que ocupa toda la pantalla.'
    },
    // Módulo 5: invitación a Trayectoria (sin repetir la línea de tiempo).
    // Los datos se cuentan a partir del contenido real de Trayectoria.
    journeyTeaser: {
      statement: [
        { text: 'Mi recorrido se construyó entre la' },
        { text: 'práctica', isKey: true },
        { text: 'y el' },
        { text: 'aprendizaje constante.', isKey: true }
      ],
      stats: {
        years: 'Años diseñando',
        companies: 'Empresas y equipos',
        studies: 'Cursos y estudios'
      },
      action: { label: 'Ver mi trayectoria', href: '/journey' }
    },
    moduleLabel: 'Módulo',
    accessMediaLabel: 'Imagen o visual de la sección',
    // Ya no se usa en el Home (ahora muestra el bloque de proyectos); queda
    // como referencia de la tarjeta de acceso anterior. "action" reemplazaba
    // al título al pasar el mouse sobre la tarjeta.
    accesses: [
      {
        label: 'Work',
        description: 'Proyectos y casos de estudio.',
        action: 'Ver proyectos',
        href: '/work'
      }
    ]
  },
  // Cierre de contacto al final de Home y Work: queda fijo detrás y la página
  // sube como una cortina para descubrirlo (referencia: karolinahess.com).
  // Página 404 con el lenguaje del archivo de /work: un frame seleccionado
  // pero vacío, Ana y Leo preguntándose qué pasó y el prompt que no logra
  // generar la dirección pedida y sugiere las páginas reales
  notFound: {
    frameName: '404 · Frame sin nombre',
    dims: '0 × 0',
    // La única capa del frame: un «404» en contorno, seleccionado como texto
    code: '404',
    layerLabel: 'Texto',
    title: 'Este frame no existe',
    text: 'La página que buscas se movió, cambió de nombre o nunca estuvo en el archivo.',
    back: { label: 'Volver al archivo', href: '/work' },
    home: { label: 'Ir al inicio', href: '/' },
    promptVerb: 'Genera la página',
    promptError: 'No encontrada',
    suggestionsLabel: 'Quizás buscabas',
    suggestions: [
      { label: 'Work', href: '/work' },
      { label: 'About', href: '/about' },
      { label: 'Trayectoria', href: '/journey' },
      { label: 'Home', href: '/' }
    ],
    you: 'Tú',
    // Lo que dicen Ana y Leo, y a qué milisegundo aparece cada mensaje
    chat: [
      {
        name: 'Ana · PM',
        color: '#9747FF',
        text: '¿Alguien movió este frame?',
        at: 1400
      },
      {
        name: 'Leo · Dev',
        color: '#14AE5C',
        text: 'Creo que nunca existió',
        at: 3000
      }
    ]
  },
  closingContact: {
    titleStart: 'Trabajemos',
    titleEnd: 'juntos',
    emailLabel: 'Escríbeme:',
    email: 'burgosrubiodaniela@gmail.com',
    copyLabel: 'Copiar correo',
    copiedLabel: 'Copiado',
    // LinkedIn y CV: pendientes del enlace y del archivo reales.
    linkedin: { label: 'LinkedIn', href: '#' },
    cv: { label: 'Descargar CV', href: '#' },
    backToTop: 'Volver arriba'
  },
  work: {
    title: 'Work',
    exampleProjectName: 'Proyecto de ejemplo',
    exampleIndustry: 'Industria o contexto de ejemplo',
    // Palabras clave de ejemplo para los proyectos que aún no tienen las suyas
    exampleTags: ['Palabra clave 1', 'Palabra clave 2'],
    imageLabel: 'Imagen del proyecto',
    caseAction: 'Ver caso',
    // Frase que resume el proyecto en el carrusel de Work, para los que aún
    // no tienen la suya
    exampleSummary: 'Frase de ejemplo que resume el proyecto',
    carouselLabel: 'Proyectos',
    carouselRole: 'carrusel',
    // Pantalla inicial de Work, en gris, antes del primer proyecto
    introEyebrow: 'Portafolio',
    introText: '7 proyectos. Usa el scroll o las flechas para recorrerlos.',
    previous: 'Proyecto anterior',
    next: 'Proyecto siguiente',
    showProject: 'Mostrar',
    projectCount: 7
  },
  caseStudy: {
    backToWork: 'Volver a Work',
    indexTitle: 'En este caso',
    factsLabel: 'Ficha del proyecto',
    // Cada proyecto arma su ficha, su introducción y sus capítulos en
    // src/content/cases/. Aquí, las etiquetas que comparten los bloques.
    labels: {
      flow: {
        goal: 'Objetivo',
        steps: 'Recorrido',
        screens: 'Pantallas'
      },
      benchmark: {
        apps: 'Aplicaciones analizadas'
      },
      sequence: {
        hint: 'Sigue bajando'
      },
      // Cuadrados de la línea de arriba para saltar entre secciones
      storyNavigation: 'Secciones del caso',
      // Sticker del submenú sobre la sección en la que ya está la persona
      currentSection: 'Estás aquí',
      prototype: {
        activate: 'Haz clic para probarlo',
        open: 'Abrir en pantalla completa',
        mobileHint: 'Pruébalo a pantalla completa'
      }
    },
    // Final del caso: tres proyectos que la persona aún no ha visto
    imageLabelCard: 'Imagen del proyecto',
    endNavigation: {
      title: 'Sigue explorando',
      backToWork: 'Ver todos los proyectos'
    }
  },
  about: {
    title: 'About',
    // Banner de About: el título "About Me" en grande; de cada letra sale una
    // nota sobre cómo trabaja (referencia: una tipografía anotada). Al hacer
    // scroll, la pantalla atraviesa las letras y llega a "Quién soy". Las notas
    // y el texto de "Quién soy" son de relleno, tomados de su CV y de sus
    // skills, por validar con Dann.
    intro: {
      title: 'About Me',
      // Una nota por letra, en el orden del título (A, b, o, u, t, M, e).
      // "short" es la versión corta que se usa en celular.
      notes: [
        {
          letter: 'A',
          short: 'Conecto personas y negocio',
          text: 'Conecto lo que necesitan las personas con los objetivos del negocio.'
        },
        {
          letter: 'b',
          short: 'Primero pregunto',
          text: 'Antes de abrir Figma, pregunto: quién lo va a usar.'
        },
        {
          letter: 'o',
          short: 'Primero la idea',
          text: 'Busco primero la idea; las pantallas llegan después.'
        },
        {
          letter: 'u',
          short: 'Valido con usuarios',
          text: 'Pongo a prueba mi intuición con usuarios.'
        },
        {
          letter: 't',
          short: 'Flujos y prototipos',
          text: 'Diseño flujos, arquitectura de información y prototipos.'
        },
        {
          letter: 'M',
          short: 'Me adapto a cada proyecto',
          text: 'Aprendo las reglas de cada proyecto antes de proponer.'
        },
        {
          letter: 'e',
          short: 'Experiencias que se construyen',
          text: 'Experiencias claras, que se pueden construir y cumplen su propósito.'
        }
      ],
      // Lo que se ve por dentro de las letras al terminar el zoom: solo la
      // frase principal (el resto se cuenta en «Hola» y no se repite)
      who: {
        label: 'Quién soy',
        statement:
          'UX/UI Designer enfocada en experiencias intuitivas y alineadas al negocio.'
      },
      scrollHint: 'Desplázate para entrar'
    },
    // Presentación con foto. Los datos salen de Trayectoria (UX/UI desde
    // 2021 en Kushki; cursos y certificaciones; sectores de Kushki y Mercado
    // Libre). Por validar con Dann; la foto llega después.
    hello: {
      eyebrow: 'Hola',
      titleStart: 'Soy',
      titleAccent: 'Daniela',
      text: 'Diseño flujos, arquitectura de información y prototipos con sistemas de diseño, y los valido para mejorar usabilidad y conversión.',
      photoLabel: 'Foto · retrato de Daniela',
      facts: [
        { value: '+5', label: 'años diseñando producto digital' },
        { value: '07', label: 'cursos y certificaciones en UX, UI e IA' },
        { value: 'Fintech', label: 'y e-commerce: Kushki y Mercado Libre' }
      ]
    },
    // Los grupos y sus habilidades vienen del CV de Dann
    services: {
      eyebrow: 'Skills profesionales',
      titleStart: 'Lo que',
      titleAccent: 'hago',
      text: 'Tres frentes que trabajo de punta a punta: entender el problema, diseñar la experiencia y llevarla a producto con el equipo.',
      groups: [
        {
          name: 'UX Strategy & Research',
          items: [
            'User research',
            'User testing',
            'Pruebas de concepto',
            'Análisis heurístico',
            'Entrevistas',
            'Análisis cualitativo y cuantitativo',
            'Síntesis de insights',
            'Validación con stakeholders'
          ]
        },
        {
          name: 'UX Design',
          items: [
            'Arquitectura de información',
            'Diseño de flujos',
            'Wireframing',
            'Prototipado de baja y alta fidelidad',
            'Diseño de interfaces',
            'Sistemas de diseño',
            'Accesibilidad',
            'Optimización de experiencia y conversión'
          ]
        },
        {
          name: 'Producto & Colaboración',
          items: [
            'Trabajo con equipos multidisciplinarios',
            'Definición de requerimientos',
            'Alineación con objetivos de negocio',
            'Iteración continua',
            'Validación previa a desarrollo'
          ]
        }
      ]
    },
    // Cómo trabaja en 4 pasos: une las notas del título con las cualidades
    // de antes (Adaptable, Conceptual, Intuitiva), sin repetirlas aparte
    process: {
      eyebrow: 'Skills como persona',
      titleStart: 'Cómo',
      titleAccent: 'trabajo',
      steps: [
        {
          number: '01',
          verb: 'Pregunto',
          trait: 'Adaptable',
          text: 'Antes de abrir Figma, pregunto quién lo va a usar y aprendo las reglas del proyecto.'
        },
        {
          number: '02',
          verb: 'Imagino',
          trait: 'Conceptual',
          text: 'Busco primero la idea; las pantallas llegan después.'
        },
        {
          number: '03',
          verb: 'Diseño',
          trait: 'Estructurada',
          text: 'Flujos, arquitectura de información y prototipos sobre un sistema de diseño.'
        },
        {
          number: '04',
          verb: 'Valido',
          trait: 'Intuitiva',
          text: 'Sigo mi intuición y después la pongo a prueba con usuarios.'
        }
      ]
    },
    // Las herramientas se muestran por nombre hasta que lleguen los logos
    tools: {
      title: 'Herramientas del día a día',
      items: [
        { name: 'Figma' },
        { name: 'Miro / FigJam' },
        { name: 'Google Suite' },
        { name: 'Notion' },
        { name: 'ChatGPT' },
        { name: 'Claude' }
      ]
    },
    // Estudios y certificaciones: salen de Trayectoria
    education: {
      eyebrow: 'Formación',
      titleStart: 'Siempre',
      titleAccent: 'aprendiendo',
      label: 'Educación y certificaciones'
    }
  }
} as const;

// Nombres reales de los proyectos ya definidos; el resto sigue como ejemplo.
// Los reales tienen su propia dirección (/work/planti); los de ejemplo, una
// numerada (/work/project-3).
const projectNames: readonly (string | undefined)[] = [
  'Planti',
  'PetRide',
  'Sonopizza',
  'Toyota',
  'Pulso by Qubo Bank',
  'Sistema de diseño',
  'Nodus'
];
const projectSlugs: readonly (string | undefined)[] = [
  'planti',
  'petride',
  'sonopizza',
  'toyota',
  'qubo-pulso',
  'design-system',
  'nodus'
];

// Subtítulo de cada proyecto, bajo su nombre en el banner y en su tarjeta
const projectIndustries: readonly (string | undefined)[] = [
  'App móvil para el cuidado de plantas',
  'App de transporte para viajar con mascotas',
  'Rediseño de app móvil para pedir pizza',
  'Rediseño de experiencia web para descubrir vehículos',
  'Crédito para microcomercios que se paga con cada venta',
  'Sistema de diseño de ejemplo para un producto digital'
];

// Tono del fondo del banner de cada caso (degradado con profundidad). Los
// proyectos sin tono usan el banner negro.
export type ProjectTone =
  | 'green'
  | 'purple'
  | 'blue'
  | 'indigo'
  | 'red'
  | 'qubo';
const projectTones: readonly (ProjectTone | undefined)[] = [
  'green',
  'indigo',
  'blue',
  'red',
  'qubo',
  undefined,
  'purple'
];

// Portada de cada proyecto: la misma imagen en su carta del carrusel de Work
// y como primera imagen al entrar a su caso (así la entrada se siente
// continua). Mientras no exista, se muestra su etiqueta.
export type ProjectCover = {
  label: string;
  src?: string;
};
const projectCovers: readonly (ProjectCover | undefined)[] = [
  { label: 'Imagen principal · mockup de una persona usando Planti' },
  { label: 'Imagen principal · persona viajando con su mascota en PetRide' },
  { label: 'Imagen principal · pizza de Sonopizza con la mascota' },
  { label: 'Imagen principal · módulo «Encuentra tu Toyota»' },
  { label: 'Imagen principal · celular con el Pulso avanzando en Qubo' },
  { label: 'Imagen principal · mosaico del sistema de diseño' }
];

// Frase que resume cada proyecto (su idea central), en el carrusel de Work
const projectSummaries: readonly (string | undefined)[] = [
  'Saber qué necesita tu planta es fácil. Recordarlo, no.',
  'Moverte con tu mascota sin preguntar si la aceptan.',
  'Pedir pizza debería ser tan fácil como antojarse.',
  'De elegir un modelo a descubrir el vehículo adecuado.',
  'El crédito que late con tu tienda.',
  'Una sola fuente de verdad para diseñar y construir.'
];

// Dos palabras clave por proyecto, para las etiquetas de su tarjeta. Las de
// Planti salen de su ficha real; el resto usa las de ejemplo.
const projectTags: readonly (readonly string[] | undefined)[] = [
  ['App móvil', 'Investigación UX'],
  ['App móvil', 'Movilidad'],
  ['App móvil', 'Rediseño'],
  ['Web de escritorio', 'Rediseño de experiencia'],
  ['App móvil', 'Fintech'],
  ['Sistema de diseño', 'Componentes']
];

export const exampleProjects = Array.from(
  { length: siteContent.work.projectCount },
  (_, index) => ({
    slug: projectSlugs[index] ?? `project-${index + 1}`,
    name:
      projectNames[index] ??
      `${siteContent.work.exampleProjectName} ${index + 1}`,
    industry: projectIndustries[index] ?? siteContent.work.exampleIndustry,
    tone: projectTones[index],
    tags: projectTags[index] ?? siteContent.work.exampleTags,
    summary: projectSummaries[index] ?? siteContent.work.exampleSummary,
    cover: projectCovers[index] ?? { label: siteContent.work.imageLabel }
  })
);

export type ExampleProject = (typeof exampleProjects)[number];
