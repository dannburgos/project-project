import { useId } from 'react';

import type { PetWireframeKey } from '@/content/petride-story.types';
import {
  WIREFRAME_HEIGHT,
  WIREFRAME_SCREENS,
  WIREFRAME_WIDTH
} from '@/lib/case-story/pet-wireframe-screens';
import {
  sketchWireframe,
  type WireTone
} from '@/lib/case-story/pet-wireframe-sketch';
import { cn } from '@/lib/utils';

const TONE_CLASS: Record<WireTone, string> = {
  ink: 'pet-wire__stroke--ink',
  faint: 'pet-wire__stroke--faint',
  text: 'pet-wire__stroke--text',
  heading: 'pet-wire__stroke--heading',
  accent: 'pet-wire__stroke--accent'
};

type PetWireframeSheetProps = {
  screen: PetWireframeKey;
};

// Una pantalla dibujada a lápiz: cada trazo mide 1 (pathLength) para que el
// movimiento lo pueda ir dibujando de punta a punta. Un filtro de ruido le da
// el borde granuloso del grafito
export function PetWireframeSheet({ screen }: PetWireframeSheetProps) {
  const filterId = `${useId()}-pencil`;
  const strokes = sketchWireframe(screen, WIREFRAME_SCREENS[screen]);

  return (
    <svg
      className="pet-wire__art"
      viewBox={`0 0 ${WIREFRAME_WIDTH} ${WIREFRAME_HEIGHT}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={filterId} x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves={2}
            seed={3}
            result="grain"
          />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale={1.6} />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        {strokes.map((stroke, index) => (
          <path
            key={index}
            className={cn('pet-wire__stroke', TONE_CLASS[stroke.tone])}
            d={stroke.d}
            pathLength={1}
            data-wire-stroke
          />
        ))}
      </g>
    </svg>
  );
}
