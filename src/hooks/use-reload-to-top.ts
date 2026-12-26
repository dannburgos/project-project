'use client';

import { useLayoutEffect } from 'react';

import { jumpPageTo } from '@/lib/page-scroll';

// Con un caso largo y fijado (el escenario), el navegador devuelve la página
// al punto donde estaba antes de recargar y el recorrido tarda en acomodarse.
// Al recargar, el caso siempre arranca arriba, en su portada.
const isReload = () => {
  const [entry] = performance.getEntriesByType('navigation');
  return (entry as PerformanceNavigationTiming | undefined)?.type === 'reload';
};

export function useReloadToTop() {
  useLayoutEffect(() => {
    if (!isReload()) return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const goTop = () => jumpPageTo(0);
    goTop();
    // Otra vez cuando el recorrido termina de medirse y al cargar todo, por
    // si algo recoloca la página después
    const frame = requestAnimationFrame(goTop);
    const timer = window.setTimeout(goTop, 400);
    window.addEventListener('load', goTop, { once: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener('load', goTop);
      window.history.scrollRestoration = previous;
    };
  }, []);
}
