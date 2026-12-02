import type { WorkLayerNode } from '@/content/work-canvas.types';

// Las capas de cada portada, por caso. Las cajas van en % del frame y siguen
// la misma estructura que su wireframe (work-canvas.ts)

const appHeader: WorkLayerNode = {
  name: 'Header',
  kind: 'group',
  box: { x: 4, y: 2, w: 92, h: 6 },
  children: [
    { name: 'Logo', kind: 'instance', box: { x: 4, y: 2, w: 26, h: 5 } },
    {
      name: 'Botón menú',
      kind: 'instance',
      box: { x: 84, y: 2.5, w: 12, h: 5.5 }
    }
  ]
};

const appProgress: WorkLayerNode = {
  name: 'Progreso',
  kind: 'group',
  box: { x: 8, y: 8.5, w: 88, h: 3 },
  children: [
    { name: 'Indicador', kind: 'shape', box: { x: 8, y: 8.5, w: 4, h: 3 } },
    {
      name: '01 / 08 · Introducción',
      kind: 'text',
      box: { x: 13, y: 8.5, w: 50, h: 3 }
    },
    { name: 'Línea', kind: 'shape', box: { x: 64, y: 9.6, w: 32, h: 0.8 } }
  ]
};

export const workCaseLayers: Readonly<
  Record<string, readonly WorkLayerNode[]>
> = {
  planti: [
    appHeader,
    appProgress,
    {
      name: 'Imagen principal',
      kind: 'image',
      box: { x: 8, y: 13, w: 88, h: 50 }
    },
    {
      name: 'Contenido',
      kind: 'group',
      box: { x: 8, y: 68, w: 88, h: 19 },
      children: [
        { name: 'Planti', kind: 'text', box: { x: 8, y: 68, w: 52, h: 8 } },
        {
          name: 'App móvil para el cuidado de plantas',
          kind: 'text',
          box: { x: 8, y: 79, w: 88, h: 8 }
        }
      ]
    }
  ],
  petride: [
    appHeader,
    {
      name: 'Logo de la app',
      kind: 'image',
      box: { x: 16, y: 13, w: 22, h: 11 }
    },
    {
      name: 'Contenido',
      kind: 'group',
      box: { x: 16, y: 27, w: 78, h: 21 },
      children: [
        { name: 'PetRide', kind: 'text', box: { x: 16, y: 27, w: 66, h: 8 } },
        { name: 'Intro', kind: 'text', box: { x: 16, y: 38, w: 78, h: 10 } }
      ]
    },
    {
      name: 'Foto de portada',
      kind: 'image',
      box: { x: 20, y: 60, w: 76, h: 40 }
    }
  ],
  sonopizza: [
    appHeader,
    appProgress,
    {
      name: 'Contenido',
      kind: 'group',
      box: { x: 8, y: 13, w: 62, h: 36 },
      children: [
        {
          name: 'Sonopizza',
          kind: 'text',
          box: { x: 8, y: 13, w: 62, h: 17 }
        },
        { name: 'Intro', kind: 'text', box: { x: 8, y: 34, w: 42, h: 15 } }
      ]
    },
    { name: 'Divisor', kind: 'shape', box: { x: 8, y: 51, w: 62, h: 0.6 } },
    {
      name: 'Ficha',
      kind: 'group',
      box: { x: 8, y: 54, w: 36, h: 29 },
      children: [
        { name: 'Rol', kind: 'text', box: { x: 8, y: 54, w: 30, h: 8 } },
        { name: 'Tipo', kind: 'text', box: { x: 8, y: 66, w: 22, h: 6 } },
        {
          name: 'Herramientas',
          kind: 'text',
          box: { x: 8, y: 75, w: 36, h: 9 }
        }
      ]
    },
    {
      name: 'Mascota',
      kind: 'image',
      box: { x: 8, y: 89, w: 44, h: 11 }
    }
  ],
  toyota: [
    {
      name: 'Navbar',
      kind: 'group',
      box: { x: 4, y: 2.5, w: 92, h: 5.5 },
      children: [
        { name: 'Logo', kind: 'instance', box: { x: 4, y: 3, w: 9, h: 5 } },
        { name: 'Links', kind: 'group', box: { x: 37, y: 2.5, w: 26, h: 5.5 } },
        {
          name: 'Acciones',
          kind: 'instance',
          box: { x: 78, y: 2.5, w: 18, h: 5.5 }
        }
      ]
    },
    {
      name: 'Hero',
      kind: 'group',
      box: { x: 4.5, y: 20, w: 91, h: 68 },
      children: [
        {
          name: 'Toyota — Beyond the model',
          kind: 'text',
          box: { x: 4.5, y: 24, w: 48, h: 14 }
        },
        {
          name: 'Imagen del auto',
          kind: 'image',
          box: { x: 32, y: 20, w: 36, h: 60 }
        },
        { name: 'Intro', kind: 'text', box: { x: 69, y: 67, w: 26, h: 10 } },
        {
          name: 'Velocímetro',
          kind: 'instance',
          box: { x: 44, y: 80, w: 12, h: 8.4 }
        }
      ]
    },
    {
      name: 'Botón siguiente',
      kind: 'instance',
      box: { x: 93, y: 87, w: 5, h: 4 }
    },
    { name: 'Línea', kind: 'shape', box: { x: 0, y: 97, w: 100, h: 0.6 } }
  ],
  'qubo-pulso': [
    appHeader,
    {
      name: 'Contenido',
      kind: 'group',
      box: { x: 7, y: 14, w: 86, h: 27 },
      children: [
        { name: 'Etiqueta', kind: 'text', box: { x: 7, y: 14, w: 45, h: 1.4 } },
        { name: 'Pulso', kind: 'text', box: { x: 7, y: 18, w: 54, h: 7 } },
        {
          name: 'by Qubo Bank',
          kind: 'text',
          box: { x: 7, y: 28, w: 40, h: 3.4 }
        },
        { name: 'Intro', kind: 'text', box: { x: 7, y: 35, w: 86, h: 6.2 } }
      ]
    },
    {
      name: 'Ficha',
      kind: 'group',
      box: { x: 7, y: 46, w: 80, h: 17 },
      children: [
        { name: 'Rol', kind: 'text', box: { x: 7, y: 46, w: 36, h: 5 } },
        { name: 'Tipo', kind: 'text', box: { x: 53, y: 46, w: 30, h: 8 } },
        { name: 'Plataforma', kind: 'text', box: { x: 7, y: 58, w: 40, h: 5 } },
        {
          name: 'Herramientas',
          kind: 'text',
          box: { x: 53, y: 58, w: 34, h: 5 }
        }
      ]
    },
    {
      name: 'Imagen principal',
      kind: 'image',
      box: { x: 7, y: 70, w: 86, h: 30 }
    }
  ],
  nodus: [
    {
      name: 'Barra del navegador',
      kind: 'instance',
      box: { x: 0, y: 0, w: 100, h: 6.5 }
    },
    {
      name: 'Navbar',
      kind: 'group',
      box: { x: 5, y: 11, w: 90, h: 5 },
      children: [
        {
          name: 'Logo',
          kind: 'instance',
          box: { x: 5, y: 12.2, w: 8, h: 2.6 }
        },
        {
          name: 'Links',
          kind: 'group',
          box: { x: 16, y: 12.9, w: 24, h: 1.2 }
        },
        {
          name: 'Botón',
          kind: 'instance',
          box: { x: 84, y: 11.3, w: 11, h: 4.4 }
        }
      ]
    },
    {
      name: 'Hero',
      kind: 'group',
      box: { x: 5, y: 21, w: 90, h: 44 },
      children: [
        {
          name: 'Etiqueta',
          kind: 'text',
          box: { x: 5, y: 26.1, w: 12.3, h: 1.6 }
        },
        {
          name: 'Título',
          kind: 'text',
          box: { x: 5, y: 29.9, w: 38.5, h: 13 }
        },
        {
          name: 'Texto',
          kind: 'text',
          box: { x: 5, y: 45.1, w: 33.6, h: 5.2 }
        },
        { name: 'Botones', kind: 'group', box: { x: 5, y: 53.9, w: 41, h: 6 } },
        { name: 'Imagen', kind: 'image', box: { x: 50, y: 21, w: 45, h: 44 } }
      ]
    },
    {
      name: 'Tarjetas',
      kind: 'group',
      box: { x: 5, y: 70, w: 90, h: 24 },
      children: [
        {
          name: 'Gráfico',
          kind: 'instance',
          box: { x: 5, y: 70, w: 28, h: 24 }
        },
        {
          name: 'Progreso',
          kind: 'instance',
          box: { x: 36, y: 70, w: 28, h: 24 }
        },
        { name: 'Lista', kind: 'instance', box: { x: 67, y: 70, w: 28, h: 24 } }
      ]
    }
  ]
};
