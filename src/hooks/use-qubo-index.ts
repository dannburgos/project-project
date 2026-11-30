'use client';

import { useEffect, useRef, useState } from 'react';

import { scrollPageTo } from '@/lib/page-scroll';

// Índice flotante del caso Qubo: dice en qué capítulo va la persona (el
// último que pasó el 40 % de la pantalla), cuánto lleva recorrido del caso y
// salta a cualquier capítulo. Solo se ve mientras el caso está en pantalla.
export function useQuboIndex(sectionIds: readonly string[]) {
  const ref = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const idsKey = sectionIds.join(',');

  useEffect(() => {
    const story = ref.current?.closest<HTMLElement>('.qb-story');
    const element = ref.current;
    if (!story || !element) return;
    const ids = idsKey.split(',');

    const update = () => {
      const rect = story.getBoundingClientRect();
      const range = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / range));
      element.style.setProperty('--qb-progress', String(progress));
      // Aparece al pasar la portada y se va cuando el caso termina
      setIsVisible(
        rect.top < -window.innerHeight * 0.5 && rect.bottom > window.innerHeight
      );

      let current = 0;
      ids.forEach((id, index) => {
        const section = document.getElementById(id);
        if (!section) return;
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = index;
        }
      });
      setActiveIndex(current);
    };

    // Se lee una vez por cuadro
    let frameId = 0;
    const requestUpdate = () => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        frameId = 0;
        update();
      });
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [idsKey]);

  const handleToggle = () => setIsOpen(current => !current);

  const handleJump = (index: number) => {
    setIsOpen(false);
    jumpToQuboSection(sectionIds[index]);
  };

  return { ref, isOpen, isVisible, activeIndex, handleToggle, handleJump };
}

// Lleva la página al inicio de un capítulo. Con
// «reducir movimiento» el salto es directo; si no, usa el mismo desplazador
// suave que el resto del sitio.
export function jumpToQuboSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY;
  const isReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (isReduced) window.scrollTo({ top });
  else scrollPageTo(top, { duration: 1.4 });
}
