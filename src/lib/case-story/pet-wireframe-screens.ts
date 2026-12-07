import type { PetWireframeKey } from '@/content/petride-story.types';

import type { WireShape } from './pet-wireframe-sketch';

// Estructura de cuatro pantallas del prototipo, solo cajas y líneas, sobre
// una hoja de 300 × 640. Las medidas salen de las pantallas finales, escaladas.
// El orden de cada lista es el orden en que el lápiz las dibuja.
export const WIREFRAME_WIDTH = 300;
export const WIREFRAME_HEIGHT = 640;

// Lo que tienen todas: el celular, la isla de la cámara, la barra de estado
// y la rayita de inicio
const DEVICE: readonly WireShape[] = [
  { kind: 'box', x: 4, y: 4, w: 292, h: 632, r: 38 },
  { kind: 'box', x: 112, y: 14, w: 76, h: 20, r: 10, tone: 'faint' },
  { kind: 'line', x1: 26, y1: 24, x2: 46, y2: 24, tone: 'text' },
  { kind: 'line', x1: 252, y1: 24, x2: 274, y2: 24, tone: 'text' }
];

const HOME_INDICATOR: WireShape = {
  kind: 'line',
  x1: 112,
  y1: 626,
  x2: 188,
  y2: 626
};

// Manzanas del mapa de la tarifa, tenues para que la ruta mande
const MAP_BLOCKS: readonly WireShape[] = [16, 88, 160, 232].flatMap(x =>
  [52, 132, 212, 292].map(
    (y): WireShape => ({
      kind: 'box',
      x,
      y,
      w: 54,
      h: 64,
      r: 8,
      tone: 'faint'
    })
  )
);

// Borde superior de la hoja que sube desde abajo, con su manija si la tiene
function bottomSheet(top: number, hasHandle = true): readonly WireShape[] {
  const sheet: WireShape[] = [
    {
      kind: 'route',
      points: [
        [4, top + 22],
        [10, top + 4],
        [30, top],
        [270, top],
        [290, top + 4],
        [296, top + 22]
      ]
    }
  ];
  if (!hasHandle) return sheet;
  return [
    ...sheet,
    { kind: 'line', x1: 134, y1: top + 12, x2: 166, y2: top + 12 }
  ];
}

const HOME: readonly WireShape[] = [
  ...DEVICE,
  // Encabezado: título, ruta del carro, mensaje y buscador
  { kind: 'line', x1: 24, y1: 72, x2: 226, y2: 72, tone: 'heading' },
  { kind: 'circle', cx: 40, cy: 108, r: 15 },
  {
    kind: 'route',
    points: [
      [60, 108],
      [120, 116],
      [190, 100],
      [276, 104]
    ],
    tone: 'accent'
  },
  { kind: 'line', x1: 24, y1: 148, x2: 208, y2: 148, tone: 'heading' },
  { kind: 'line', x1: 24, y1: 170, x2: 262, y2: 170, tone: 'text' },
  { kind: 'box', x: 20, y: 188, w: 260, h: 42, r: 14 },
  { kind: 'circle', cx: 42, cy: 209, r: 7 },
  { kind: 'line', x1: 58, y1: 209, x2: 150, y2: 209, tone: 'text' },
  { kind: 'box', x: 210, y: 197, w: 60, h: 24, r: 10 },
  {
    kind: 'route',
    points: [
      [4, 228],
      [12, 248],
      [34, 254],
      [296, 254]
    ]
  },
  // Lugares guardados
  { kind: 'box', x: 20, y: 270, w: 126, h: 46, r: 12 },
  { kind: 'box', x: 30, y: 280, w: 26, h: 26, r: 7 },
  { kind: 'line', x1: 66, y1: 286, x2: 104, y2: 286, tone: 'text' },
  { kind: 'line', x1: 66, y1: 302, x2: 128, y2: 302, tone: 'text' },
  { kind: 'box', x: 156, y: 270, w: 124, h: 46, r: 12 },
  { kind: 'box', x: 166, y: 280, w: 26, h: 26, r: 7 },
  { kind: 'line', x1: 202, y1: 286, x2: 256, y2: 286, tone: 'text' },
  { kind: 'line', x1: 202, y1: 302, x2: 244, y2: 302, tone: 'text' },
  // Mascotas
  { kind: 'line', x1: 20, y1: 342, x2: 124, y2: 342, tone: 'heading' },
  { kind: 'line', x1: 252, y1: 342, x2: 280, y2: 342, tone: 'text' },
  ...[20, 86, 152].flatMap((x): WireShape[] => [
    { kind: 'image', x, y: 358, w: 56, h: 56, r: 14 },
    { kind: 'line', x1: x + 12, y1: 428, x2: x + 44, y2: 428, tone: 'text' }
  ]),
  { kind: 'box', x: 218, y: 358, w: 56, h: 56, r: 14 },
  { kind: 'line', x1: 238, y1: 386, x2: 254, y2: 386 },
  { kind: 'line', x1: 246, y1: 378, x2: 246, y2: 394 },
  // Ideas de viaje
  { kind: 'line', x1: 20, y1: 458, x2: 194, y2: 458, tone: 'heading' },
  { kind: 'box', x: 20, y: 474, w: 260, h: 86, r: 20, tone: 'accent' },
  { kind: 'image', x: 34, y: 490, w: 46, h: 46, r: 12 },
  { kind: 'line', x1: 92, y1: 502, x2: 206, y2: 502, tone: 'text' },
  { kind: 'line', x1: 92, y1: 522, x2: 170, y2: 522, tone: 'text' },
  // Menú inferior
  { kind: 'line', x1: 4, y1: 584, x2: 296, y2: 584 },
  ...[52, 116, 184, 248].map(
    (cx): WireShape => ({ kind: 'circle', cx, cy: 604, r: 9 })
  ),
  HOME_INDICATOR
];

const IDENTITY: readonly WireShape[] = [
  ...DEVICE,
  // Cerrar y avance del registro
  { kind: 'circle', cx: 38, cy: 66, r: 16 },
  { kind: 'line', x1: 68, y1: 66, x2: 160, y2: 66, tone: 'accent' },
  { kind: 'line', x1: 170, y1: 66, x2: 278, y2: 66, tone: 'faint' },
  { kind: 'line', x1: 50, y1: 106, x2: 250, y2: 106, tone: 'heading' },
  // Foto de la mascota con su botón
  { kind: 'image', x: 20, y: 126, w: 260, h: 140, r: 18 },
  { kind: 'box', x: 184, y: 236, w: 88, h: 22, r: 11 },
  // Nombre
  { kind: 'line', x1: 20, y1: 290, x2: 72, y2: 290, tone: 'text' },
  { kind: 'box', x: 20, y: 300, w: 260, h: 38, r: 12 },
  { kind: 'line', x1: 34, y1: 319, x2: 72, y2: 319, tone: 'text' },
  // Especie
  { kind: 'line', x1: 20, y1: 360, x2: 84, y2: 360, tone: 'text' },
  { kind: 'box', x: 20, y: 370, w: 124, h: 44, r: 12, tone: 'accent' },
  { kind: 'circle', cx: 52, cy: 392, r: 9 },
  { kind: 'line', x1: 70, y1: 392, x2: 112, y2: 392, tone: 'text' },
  { kind: 'box', x: 156, y: 370, w: 124, h: 44, r: 12 },
  { kind: 'circle', cx: 188, cy: 392, r: 9 },
  { kind: 'line', x1: 206, y1: 392, x2: 240, y2: 392, tone: 'text' },
  // Sexo
  { kind: 'line', x1: 20, y1: 436, x2: 132, y2: 436, tone: 'text' },
  { kind: 'box', x: 20, y: 446, w: 124, h: 36, r: 12 },
  { kind: 'line', x1: 50, y1: 464, x2: 114, y2: 464, tone: 'text' },
  { kind: 'box', x: 156, y: 446, w: 124, h: 36, r: 12 },
  { kind: 'line', x1: 188, y1: 464, x2: 248, y2: 464, tone: 'text' },
  // Raza, con su flecha de lista
  { kind: 'line', x1: 20, y1: 504, x2: 62, y2: 504, tone: 'text' },
  { kind: 'box', x: 20, y: 514, w: 260, h: 38, r: 12 },
  { kind: 'line', x1: 34, y1: 533, x2: 96, y2: 533, tone: 'text' },
  {
    kind: 'route',
    points: [
      [254, 529],
      [260, 536],
      [266, 529]
    ]
  },
  // Botón para seguir
  { kind: 'box', x: 20, y: 572, w: 260, h: 42, r: 21, tone: 'accent' },
  { kind: 'line', x1: 122, y1: 593, x2: 178, y2: 593, tone: 'text' },
  HOME_INDICATOR
];

const FARE: readonly WireShape[] = [
  ...DEVICE,
  // Mapa con la ruta del viaje
  ...MAP_BLOCKS,
  {
    kind: 'route',
    points: [
      [84, 330],
      [84, 248],
      [160, 248],
      [160, 170],
      [236, 170],
      [236, 78]
    ],
    tone: 'accent'
  },
  { kind: 'circle', cx: 84, cy: 336, r: 7 },
  { kind: 'circle', cx: 236, cy: 66, r: 10 },
  { kind: 'box', x: 124, y: 52, w: 96, h: 34, r: 10 },
  { kind: 'circle', cx: 196, cy: 210, r: 18 },
  { kind: 'circle', cx: 36, cy: 66, r: 16 },
  // Hoja con la tarifa
  ...bottomSheet(380),
  { kind: 'box', x: 20, y: 406, w: 260, h: 72, r: 16 },
  { kind: 'image', x: 30, y: 416, w: 120, h: 52, r: 10 },
  { kind: 'line', x1: 204, y1: 428, x2: 266, y2: 428, tone: 'text' },
  { kind: 'line', x1: 180, y1: 452, x2: 266, y2: 452, tone: 'heading' },
  { kind: 'box', x: 20, y: 490, w: 70, h: 26, r: 13 },
  { kind: 'box', x: 98, y: 490, w: 70, h: 26, r: 13 },
  { kind: 'box', x: 176, y: 490, w: 104, h: 26, r: 13 },
  // Origen y destino
  { kind: 'circle', cx: 30, cy: 536, r: 5 },
  { kind: 'line', x1: 44, y1: 536, x2: 184, y2: 536, tone: 'text' },
  { kind: 'line', x1: 30, y1: 543, x2: 30, y2: 553, tone: 'faint' },
  { kind: 'circle', cx: 30, cy: 560, r: 5 },
  { kind: 'line', x1: 44, y1: 560, x2: 206, y2: 560, tone: 'text' },
  { kind: 'box', x: 20, y: 576, w: 260, h: 40, r: 20, tone: 'accent' },
  { kind: 'line', x1: 118, y1: 596, x2: 182, y2: 596, tone: 'text' },
  HOME_INDICATOR
];

const RATING: readonly WireShape[] = [
  ...DEVICE,
  // Encabezado: llegada, destino y resumen del viaje
  { kind: 'circle', cx: 30, cy: 88, r: 5, tone: 'accent' },
  { kind: 'line', x1: 42, y1: 88, x2: 104, y2: 88, tone: 'text' },
  { kind: 'line', x1: 264, y1: 80, x2: 280, y2: 96 },
  { kind: 'line', x1: 280, y1: 80, x2: 264, y2: 96 },
  { kind: 'line', x1: 24, y1: 112, x2: 184, y2: 112, tone: 'heading' },
  { kind: 'line', x1: 24, y1: 134, x2: 112, y2: 134, tone: 'text' },
  { kind: 'box', x: 22, y: 150, w: 164, h: 34, r: 17 },
  { kind: 'avatar', cx: 40, cy: 167, r: 11 },
  { kind: 'avatar', cx: 58, cy: 167, r: 11 },
  { kind: 'line', x1: 76, y1: 167, x2: 170, y2: 167, tone: 'text' },
  { kind: 'box', x: 204, y: 150, w: 74, h: 34, r: 17 },
  { kind: 'line', x1: 222, y1: 161, x2: 260, y2: 161, tone: 'text' },
  { kind: 'line', x1: 216, y1: 174, x2: 266, y2: 174, tone: 'text' },
  // Hoja con la calificación
  ...bottomSheet(202, false),
  { kind: 'avatar', cx: 42, cy: 238, r: 17 },
  { kind: 'line', x1: 70, y1: 238, x2: 226, y2: 238, tone: 'heading' },
  // Cinco huellas: cuatro marcadas y la última vacía
  ...[22, 76, 130, 184, 238].flatMap((x, index): WireShape[] => {
    const tone = index === 3 ? 'accent' : index === 4 ? 'faint' : 'ink';
    return [
      { kind: 'box', x, y: 262, w: 40, h: 40, r: 12, tone },
      { kind: 'circle', cx: x + 20, cy: 284, r: 6, tone },
      { kind: 'circle', cx: x + 13, cy: 274, r: 2.5, tone },
      { kind: 'circle', cx: x + 27, cy: 274, r: 2.5, tone }
    ];
  }),
  { kind: 'line', x1: 22, y1: 322, x2: 70, y2: 322, tone: 'text' },
  { kind: 'line', x1: 252, y1: 322, x2: 278, y2: 322, tone: 'text' },
  // Lo que destaca del viaje
  { kind: 'line', x1: 22, y1: 348, x2: 112, y2: 348, tone: 'text' },
  { kind: 'box', x: 22, y: 362, w: 112, h: 26, r: 13, tone: 'accent' },
  { kind: 'box', x: 142, y: 362, w: 58, h: 26, r: 13 },
  { kind: 'box', x: 22, y: 396, w: 122, h: 26, r: 13, tone: 'accent' },
  { kind: 'box', x: 152, y: 396, w: 82, h: 26, r: 13 },
  // Propina y mensaje opcionales
  { kind: 'box', x: 22, y: 438, w: 256, h: 112, r: 16 },
  { kind: 'line', x1: 36, y1: 458, x2: 190, y2: 458, tone: 'text' },
  ...[36, 94, 152].map(
    (x): WireShape => ({ kind: 'box', x, y: 472, w: 52, h: 26, r: 8 })
  ),
  { kind: 'box', x: 210, y: 472, w: 54, h: 26, r: 8 },
  { kind: 'box', x: 36, y: 508, w: 228, h: 30, r: 10 },
  { kind: 'line', x1: 50, y1: 523, x2: 150, y2: 523, tone: 'text' },
  // Enviar
  { kind: 'box', x: 22, y: 570, w: 256, h: 40, r: 20, tone: 'accent' },
  { kind: 'line', x1: 110, y1: 590, x2: 190, y2: 590, tone: 'text' },
  HOME_INDICATOR
];

export const WIREFRAME_SCREENS: Record<PetWireframeKey, readonly WireShape[]> =
  {
    home: HOME,
    identity: IDENTITY,
    fare: FARE,
    rating: RATING
  };
