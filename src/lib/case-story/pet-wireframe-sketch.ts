// Convierte formas limpias (cajas, líneas, círculos) en trazos que parecen
// hechos a mano: las esquinas se mueven un poco, las rectas se curvan apenas y
// cada trazo se pasa de largo al cerrar, como un lápiz sobre papel. El azar va
// con semilla para que servidor y navegador dibujen exactamente lo mismo.

// ink: lápiz normal · faint: trazo de fondo (mapa, cruces de imagen) ·
// text: barra que reemplaza un texto · heading: barra gruesa de un título ·
// accent: lo importante (botón principal, ruta), en el azul de la marca
export type WireTone = 'ink' | 'faint' | 'text' | 'heading' | 'accent';

type WireBox = {
  kind: 'box' | 'image';
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  tone?: WireTone;
};

type WireCircle = {
  kind: 'circle' | 'avatar';
  cx: number;
  cy: number;
  r: number;
  tone?: WireTone;
};

type WireLine = {
  kind: 'line';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tone?: WireTone;
};

type WireRoute = {
  kind: 'route';
  points: readonly (readonly [number, number])[];
  tone?: WireTone;
};

export type WireShape = WireBox | WireCircle | WireLine | WireRoute;

export type WireStroke = {
  d: string;
  tone: WireTone;
};

// Cuánto se mueve el lápiz: poco en los bordes, un poco más en la segunda
// pasada de las cajas
const WOBBLE = 1;
const SECOND_PASS_WOBBLE = 1.8;
const OVERSHOOT = 4;

function seededRandom(seed: string) {
  let state = 0;
  for (const char of seed) state = (state * 31 + char.charCodeAt(0)) | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}

type Jitter = (amount?: number) => number;

function sketchBox(box: WireBox, jitter: Jitter, amount: number) {
  const { x, y, w, h } = box;
  const r = Math.min(box.r ?? 0, w / 2, h / 2);
  const j = () => round(jitter(amount));
  const right = x + w;
  const bottom = y + h;
  const start = x + r;
  return [
    `M${round(start + j())} ${round(y + j())}`,
    `L${round(right - r + j())} ${round(y + j())}`,
    `Q${right + j()} ${y + j()} ${right + j()} ${round(y + r + j())}`,
    `L${right + j()} ${round(bottom - r + j())}`,
    `Q${right + j()} ${bottom + j()} ${round(right - r + j())} ${bottom + j()}`,
    `L${round(x + r + j())} ${bottom + j()}`,
    `Q${x + j()} ${bottom + j()} ${x + j()} ${round(bottom - r + j())}`,
    `L${x + j()} ${round(y + r + j())}`,
    `Q${x + j()} ${y + j()} ${round(start + j())} ${y + j()}`,
    // Se pasa de largo al cerrar, como cuando se dibuja rápido
    `L${round(start + OVERSHOOT + j())} ${round(y + j())}`
  ].join(' ');
}

function sketchLine(
  [x1, y1]: readonly [number, number],
  [x2, y2]: readonly [number, number],
  jitter: Jitter
) {
  const length = Math.hypot(x2 - x1, y2 - y1) || 1;
  // La recta se curva apenas hacia un lado, perpendicular a su dirección
  const bow = jitter(Math.min(2, length / 60));
  const midX = (x1 + x2) / 2 + ((y1 - y2) / length) * bow;
  const midY = (y1 + y2) / 2 + ((x2 - x1) / length) * bow;
  return `M${round(x1 + jitter())} ${round(y1 + jitter())} Q${round(midX)} ${round(midY)} ${round(x2 + jitter())} ${round(y2 + jitter())}`;
}

// Una sola línea continua que pasa por todos los puntos, cada tramo con su
// leve curva
function sketchRoute(
  points: readonly (readonly [number, number])[],
  jitter: Jitter
) {
  const [first, ...rest] = points;
  const segments = rest.map((point, index) => {
    const from = points[index];
    const bow = jitter(1.5);
    const length = Math.hypot(point[0] - from[0], point[1] - from[1]) || 1;
    const midX =
      (from[0] + point[0]) / 2 + ((from[1] - point[1]) / length) * bow;
    const midY =
      (from[1] + point[1]) / 2 + ((point[0] - from[0]) / length) * bow;
    return `Q${round(midX)} ${round(midY)} ${round(point[0])} ${round(point[1])}`;
  });
  return [`M${round(first[0])} ${round(first[1])}`, ...segments].join(' ');
}

function sketchCircle(circle: WireCircle, jitter: Jitter) {
  const { cx, cy, r } = circle;
  const start = jitter(Math.PI);
  const point = (angle: number, radius: number) =>
    `${round(cx + Math.cos(angle) * radius)} ${round(cy + Math.sin(angle) * radius)}`;
  const segments = [1, 2, 3, 4].map(step => {
    const radius = round(r + jitter(r > 10 ? 1.2 : 0.5));
    return `A${radius} ${radius} 0 0 1 ${point(start + (step * Math.PI) / 2, radius)}`;
  });
  // Un cuarto de vuelta más corto que el giro completo no cierra: se agrega
  // un tramo de más para que la punta quede encima del comienzo
  const extra = `A${r} ${r} 0 0 1 ${point(start + Math.PI * 2 + 0.35, r)}`;
  return [`M${point(start, r)}`, ...segments, extra].join(' ');
}

function strokesOf(shape: WireShape, jitter: Jitter): WireStroke[] {
  const tone = shape.tone ?? 'ink';
  switch (shape.kind) {
    case 'box':
      return [
        { d: sketchBox(shape, jitter, WOBBLE), tone },
        // Segunda pasada, más suelta y tenue: el gesto típico del boceto
        { d: sketchBox(shape, jitter, SECOND_PASS_WOBBLE), tone: 'faint' }
      ];
    case 'image': {
      const inset = 6;
      const left = shape.x + inset;
      const top = shape.y + inset;
      const right = shape.x + shape.w - inset;
      const bottom = shape.y + shape.h - inset;
      return [
        { d: sketchBox(shape, jitter, WOBBLE), tone },
        { d: sketchLine([left, top], [right, bottom], jitter), tone: 'faint' },
        { d: sketchLine([right, top], [left, bottom], jitter), tone: 'faint' }
      ];
    }
    case 'circle':
      return [{ d: sketchCircle(shape, jitter), tone }];
    case 'avatar': {
      const cross = shape.r * 0.62;
      const { cx, cy } = shape;
      return [
        { d: sketchCircle(shape, jitter), tone },
        {
          d: sketchLine(
            [cx - cross, cy - cross],
            [cx + cross, cy + cross],
            jitter
          ),
          tone: 'faint'
        },
        {
          d: sketchLine(
            [cx + cross, cy - cross],
            [cx - cross, cy + cross],
            jitter
          ),
          tone: 'faint'
        }
      ];
    }
    case 'line':
      return [
        {
          d: sketchLine([shape.x1, shape.y1], [shape.x2, shape.y2], jitter),
          tone
        }
      ];
    case 'route':
      return [{ d: sketchRoute(shape.points, jitter), tone }];
  }
}

// Trazos de una pantalla, en el mismo orden en que se dibujan
export function sketchWireframe(
  seed: string,
  shapes: readonly WireShape[]
): WireStroke[] {
  const random = seededRandom(seed);
  const jitter: Jitter = (amount = WOBBLE) => (random() * 2 - 1) * amount;
  return shapes.flatMap(shape => strokesOf(shape, jitter));
}
