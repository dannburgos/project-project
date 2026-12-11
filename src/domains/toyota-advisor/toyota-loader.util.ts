// Los 4 carros del loader, de lado y mirando a la izquierda, hechos de trazos
// sueltos: cada uno entra desde un punto distinto hasta armar el carro
type Point = readonly [number, number];

type CarSpec = {
  nose: number;
  tail: number;
  frontWheel: number;
  rearWheel: number;
  radius: number;
  hood: Point;
  cowl: Point;
  roofFront: Point;
  roofRear: Point;
  // Remate de atrás: portón en las SUV, espaldar y platón en la pick-up
  deck: Point;
  deckEnd: Point;
  rear: number;
  belt: number;
  pillar: number;
  glassTop: number;
  glassBottom: number;
  hasRails?: boolean;
  hasLuggage?: boolean;
  hasBed?: boolean;
};

const GROUND = 300;

// Yaris HB, Corolla Cross, Hilux y Fortuner
const CARS: readonly CarSpec[] = [
  {
    nose: 168,
    tail: 636,
    frontWheel: 252,
    rearWheel: 556,
    radius: 40,
    hood: [190, 198],
    cowl: [300, 174],
    roofFront: [398, 112],
    roofRear: [552, 116],
    deck: [606, 142],
    deckEnd: [632, 188],
    rear: 222,
    belt: 170,
    pillar: 466,
    glassTop: 540,
    glassBottom: 588
  },
  {
    nose: 132,
    tail: 668,
    frontWheel: 232,
    rearWheel: 566,
    radius: 45,
    hood: [152, 184],
    cowl: [292, 162],
    roofFront: [392, 100],
    roofRear: [570, 104],
    deck: [636, 136],
    deckEnd: [664, 180],
    rear: 220,
    belt: 158,
    pillar: 468,
    glassTop: 566,
    glassBottom: 620,
    hasRails: true
  },
  {
    nose: 86,
    tail: 732,
    frontWheel: 196,
    rearWheel: 604,
    radius: 49,
    hood: [100, 170],
    cowl: [262, 156],
    roofFront: [340, 88],
    roofRear: [470, 90],
    deck: [502, 168],
    deckEnd: [728, 170],
    rear: 220,
    belt: 152,
    pillar: 400,
    glassTop: 468,
    glassBottom: 484,
    hasBed: true
  },
  {
    nose: 118,
    tail: 698,
    frontWheel: 222,
    rearWheel: 588,
    radius: 50,
    hood: [136, 164],
    cowl: [278, 144],
    roofFront: [356, 72],
    roofRear: [636, 74],
    deck: [674, 108],
    deckEnd: [692, 172],
    rear: 218,
    belt: 140,
    pillar: 446,
    glassTop: 634,
    glassBottom: 656,
    hasLuggage: true
  }
];

// De dónde llega cada pieza (y hacia dónde sale al desarmarse)
type Scatter = { x: number; y: number; turn: number };

export type LoaderPiece = {
  id: string;
  d: string;
  tone: 'line' | 'accent' | 'patch';
  scatter: Scatter;
  // Cuánto espera antes de entrar, en segundos
  delay: number;
};

export type LoaderWheel = {
  id: string;
  x: number;
  y: number;
  radius: number;
  scatter: Scatter;
};

export type LoaderCar = {
  pieces: readonly LoaderPiece[];
  wheels: readonly LoaderWheel[];
};

const SILL = 14;
const ARCH_GAP = 14;

function buildCar(car: CarSpec, carIndex: number): LoaderCar {
  const { nose, tail, hood, cowl, roofFront, roofRear, deck, deckEnd } = car;
  const { belt, pillar, frontWheel, rearWheel } = car;
  const wheelY = GROUND - car.radius;
  const floor = wheelY + SILL;
  const arch = car.radius + ARCH_GAP;
  const half = Math.round(Math.sqrt(arch ** 2 - SILL ** 2));
  const roofY = roofFront[1];
  const glassY = roofY + 20;
  const doorStart = cowl[0] + 24;
  const panelTop = belt + 46;
  const panelBottom = floor - 26;

  // Cada carro gira las direcciones de entrada: ninguno se arma igual
  const scatterFrom = (x: number, y: number, turn: number): Scatter => {
    const side = carIndex % 2 === 0 ? 1 : -1;
    const lift = carIndex < 2 ? 1 : -1;
    return { x: x * side, y: y * lift, turn: turn * side };
  };

  const pieces: LoaderPiece[] = [
    {
      id: 'nose',
      d: `M ${frontWheel - half - 10} ${floor} L ${nose + 18} ${floor} C ${nose} ${floor - 2} ${nose - 4} ${hood[1] + 40} ${nose + 4} ${hood[1] + 18} C ${nose + 8} ${hood[1] + 4} ${nose + 12} ${hood[1]} ${hood[0] + 8} ${hood[1] - 3}`,
      tone: 'line',
      scatter: scatterFrom(-120, 30, -50),
      delay: 0
    },
    {
      id: 'hood',
      d: `M ${cowl[0] + 4} ${cowl[1]} C ${cowl[0] - 50} ${cowl[1]} ${hood[0] + 60} ${hood[1] - 16} ${hood[0] + 24} ${hood[1] - 8}`,
      tone: 'line',
      scatter: scatterFrom(-70, -90, 40),
      delay: 0.06
    },
    {
      id: 'roof',
      d: `M ${cowl[0] + 8} ${cowl[1] - 6} C ${cowl[0] + 40} ${cowl[1] - 32} ${roofFront[0] - 38} ${roofY + 8} ${roofFront[0]} ${roofY} C ${roofFront[0] + 50} ${roofY - 8} ${roofRear[0] - 50} ${roofRear[1] - 8} ${roofRear[0]} ${roofRear[1]}`,
      tone: 'line',
      scatter: scatterFrom(40, -120, 18),
      delay: 0.03
    },
    {
      id: 'deck',
      d: `M ${deckEnd[0]} ${deckEnd[1]} C ${deckEnd[0] - 8} ${deckEnd[1] - 8} ${deck[0] + 10} ${deck[1] + 6} ${deck[0]} ${deck[1]} C ${deck[0] - 8} ${deck[1] - 14} ${roofRear[0] + 18} ${roofRear[1] + 3} ${roofRear[0] + 10} ${roofRear[1] + 2}`,
      tone: 'line',
      scatter: scatterFrom(110, -70, 60),
      delay: 0.09
    },
    {
      id: 'tail',
      d: `M ${deckEnd[0] + 2} ${deckEnd[1] + 12} C ${deckEnd[0] + 8} ${deckEnd[1] + 18} ${tail} ${car.rear - 16} ${tail} ${car.rear} C ${tail} ${floor - 14} ${tail - 4} ${floor} ${tail - 18} ${floor} L ${rearWheel + half + 8} ${floor}`,
      tone: 'line',
      scatter: scatterFrom(130, 30, -45),
      delay: 0.02
    },
    {
      id: 'front-arch',
      d: `M ${frontWheel + half} ${floor} A ${arch} ${arch} 0 1 0 ${frontWheel - half} ${floor}`,
      tone: 'line',
      scatter: scatterFrom(-60, 70, 90),
      delay: 0.1
    },
    {
      id: 'rear-arch',
      d: `M ${rearWheel - half} ${floor} A ${arch} ${arch} 0 1 1 ${rearWheel + half} ${floor}`,
      tone: 'line',
      scatter: scatterFrom(70, 70, -90),
      delay: 0.12
    },
    {
      id: 'sill',
      d: `M ${rearWheel - half - 14} ${floor} L ${frontWheel + half + 14} ${floor}`,
      tone: 'line',
      scatter: scatterFrom(0, 90, 24),
      delay: 0.05
    },
    {
      id: 'front-glass',
      d: `M ${pillar - 10} ${belt} L ${pillar - 10} ${glassY} L ${roofFront[0] + 14} ${glassY + 1} C ${roofFront[0] - 12} ${glassY + 4} ${cowl[0] + 62} ${belt - 22} ${cowl[0] + 38} ${belt} L ${pillar - 40} ${belt}`,
      tone: 'line',
      scatter: scatterFrom(-90, -40, -70),
      delay: 0.14
    },
    {
      id: 'rear-glass',
      d: `M ${pillar + 10} ${glassY} L ${pillar + 10} ${belt} L ${car.glassBottom - 10} ${belt} L ${car.glassTop - 10} ${glassY + 3} L ${pillar + 34} ${glassY}`,
      tone: 'line',
      scatter: scatterFrom(90, -50, 70),
      delay: 0.16
    },
    {
      id: 'door-front',
      d: `M ${doorStart} ${belt + 18} L ${doorStart + 6} ${panelBottom + 4}`,
      tone: 'line',
      scatter: scatterFrom(-40, 60, 120),
      delay: 0.18
    },
    {
      id: 'door-back',
      d: `M ${pillar} ${panelBottom + 4} L ${pillar} ${belt + 14}`,
      tone: 'line',
      scatter: scatterFrom(30, -60, -120),
      delay: 0.2
    },
    {
      id: 'handle-front',
      d: `M ${pillar - 42} ${belt + 24} L ${pillar - 20} ${belt + 24}`,
      tone: 'line',
      scatter: scatterFrom(-30, -50, 180),
      delay: 0.24
    },
    {
      id: 'headlight',
      d: `M ${nose + 12} ${hood[1] + 24} L ${nose + 44} ${hood[1] + 17}`,
      tone: 'line',
      scatter: scatterFrom(-90, -20, 160),
      delay: 0.22
    },
    {
      id: 'taillight',
      d: `M ${tail - 6} ${car.rear - 22} L ${tail - 30} ${car.rear - 26}`,
      tone: 'accent',
      scatter: scatterFrom(100, -10, -160),
      delay: 0.22
    },
    {
      id: 'panel',
      d: `M ${doorStart + 34} ${panelTop} L ${rearWheel - arch - 34} ${panelTop - 6} L ${rearWheel - arch - 46} ${panelBottom} L ${doorStart + 44} ${panelBottom} Z`,
      tone: 'patch',
      scatter: scatterFrom(0, 60, 40),
      delay: 0
    }
  ];

  if (car.hasRails || car.hasLuggage) {
    pieces.push({
      id: 'rail',
      d: `M ${roofRear[0] - 22} ${roofY - 18} L ${roofFront[0] + 26} ${roofY - 18}`,
      tone: 'line',
      scatter: { x: 0, y: -80, turn: 20 },
      delay: 0.24
    });
  }
  if (car.hasBed) {
    pieces.push({
      id: 'bed',
      d: `M ${deck[0] + 20} ${deck[1] + 20} L ${deckEnd[0] - 30} ${deck[1] + 20}`,
      tone: 'line',
      scatter: scatterFrom(90, -60, 60),
      delay: 0.2
    });
  }
  if (car.hasLuggage) {
    const top = roofY - 24;
    const box = (x: number, width: number, height: number) =>
      `M ${x} ${top} L ${x} ${top - height} L ${x + width} ${top - height} L ${x + width} ${top} Z M ${x + width / 2} ${top} L ${x + width / 2} ${top - height}`;
    pieces.push(
      {
        id: 'luggage-big',
        d: box(roofFront[0] + 70, 92, 30),
        tone: 'line',
        scatter: { x: -50, y: -70, turn: -60 },
        delay: 0.36
      },
      {
        id: 'luggage-small',
        d: box(roofFront[0] + 172, 60, 22),
        tone: 'accent',
        scatter: { x: 60, y: -80, turn: 70 },
        delay: 0.44
      }
    );
  }

  return {
    pieces,
    wheels: [
      {
        id: 'front',
        x: frontWheel,
        y: wheelY,
        radius: car.radius,
        scatter: scatterFrom(-130, 0, -200)
      },
      {
        id: 'rear',
        x: rearWheel,
        y: wheelY,
        radius: car.radius,
        scatter: scatterFrom(130, 0, 200)
      }
    ]
  };
}

export const LOADER_CARS: readonly LoaderCar[] = CARS.map(buildCar);
