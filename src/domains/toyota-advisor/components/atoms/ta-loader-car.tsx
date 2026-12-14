import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';
import type { LoaderCar, LoaderPiece } from '../../toyota-loader.util';

type TaLoaderCarProps = {
  car: LoaderCar;
  // Su turno en la secuencia, desde 0
  turn: number;
};

const TONE_CLASS: Record<LoaderPiece['tone'], string> = {
  line: '',
  accent: 'ta-loader__piece--accent',
  patch: 'ta-loader__piece--patch'
};

// Qué tanto se separan las piezas: 1 es el estallido completo
const SPREAD = 0.55;

function getMotion(
  turn: number,
  { x, y, turn: angle }: LoaderPiece['scatter'],
  delay: number
): CSSProperties {
  return {
    '--turn': turn,
    '--x': `${x * SPREAD}px`,
    '--y': `${y * SPREAD}px`,
    '--angle': `${angle * SPREAD}deg`,
    '--wait': `${delay}s`
  } as CSSProperties;
}

// Un carro en líneas: cada pieza se traza y llega desde su propio punto
export function TaLoaderCar({ car, turn }: TaLoaderCarProps) {
  return (
    <g>
      {car.pieces.map(piece => (
        <path
          key={piece.id}
          d={piece.d}
          pathLength={1}
          className={cn('ta-loader__piece', TONE_CLASS[piece.tone])}
          style={getMotion(turn, piece.scatter, piece.delay)}
        />
      ))}
      {car.wheels.map(({ id, x, y, radius, scatter }) => (
        <g key={id} transform={`translate(${x} ${y})`}>
          <g
            className="ta-loader__piece ta-loader__piece--wheel"
            style={getMotion(turn, scatter, 0.08)}
          >
            <g className="ta-loader__spin">
              <circle r={radius} />
              <circle r={radius * 0.5} />
              <path d={`M 0 ${-radius * 0.5} V ${radius * 0.5}`} />
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}
