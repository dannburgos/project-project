'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';

import {
  setupPetrideMotion,
  setupPetrideStatic
} from '@/lib/case-story/petride-motion';
import {
  collapseDesignSystem,
  pinDesignSystem
} from '@/lib/case-story/petride-ds-blocks';

gsap.registerPlugin(ScrollTrigger);

const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';
const STATIC_QUERY = '(prefers-reduced-motion: reduce)';
// El movimiento cambia entre celular y pantallas grandes: se arma una vez por
// cada ancho, para que al pasar de uno a otro se rehaga sin recargar
const WIDTH_QUERIES = ['(max-width: 767px)', '(min-width: 767.02px)'];

// Caso de PetRide con scroll libre. Con movimiento, cada módulo anima al
// llegar; con "reducir movimiento", todo queda visible y quieto.
export function usePetrideStory<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const media = gsap.matchMedia();
    // Va antes que el movimiento, que mide la página ya plegada
    media.add(WIDTH_QUERIES[0], () => collapseDesignSystem(root), root);
    media.add(WIDTH_QUERIES[1], () => pinDesignSystem(root), root);
    WIDTH_QUERIES.forEach(width => {
      media.add(
        `${MOTION_QUERY} and ${width}`,
        () => setupPetrideMotion(root),
        root
      );
    });
    media.add(STATIC_QUERY, () => setupPetrideStatic(root), root);

    return () => media.revert();
  }, []);

  return ref;
}
