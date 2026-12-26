'use client';

import type { MouseEvent } from 'react';

import { STORY_PART_EVENT } from '@/lib/case-story/motion';

// Pide al recorrido que vaya a una parte del sistema de diseño. El aviso sube
// desde la píldora hasta el caso, que sabe si salta en el escenario o baja en
// la columna
export function useSonoDsPartJump() {
  return (event: MouseEvent<HTMLElement>, part: number) => {
    event.currentTarget.dispatchEvent(
      new CustomEvent(STORY_PART_EVENT, { detail: part, bubbles: true })
    );
  };
}
