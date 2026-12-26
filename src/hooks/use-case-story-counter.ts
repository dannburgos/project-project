'use client';

import { useEffect, useRef, useState } from 'react';

import { STORY_JUMP_EVENT, STORY_SECTION_EVENT } from '@/lib/case-story/motion';

// Contador discreto del recorrido: escucha en qué sección va el escenario y,
// al elegir una de la lista, le pide que salte a ella.
// `initialSection` es -1 cuando el caso empieza en una portada, antes del primer
// capítulo
export function useCaseStoryCounter(initialSection = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [section, setSection] = useState(initialSection);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const story = ref.current?.closest('[data-case-story]');
    if (!story) return;
    const handleSection = (event: Event) => {
      setSection((event as CustomEvent<number>).detail);
    };
    story.addEventListener(STORY_SECTION_EVENT, handleSection);
    return () => story.removeEventListener(STORY_SECTION_EVENT, handleSection);
  }, []);

  // La lista abierta se cierra al tocar fuera o con Esc
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // Esc solo cierra la lista, sin salir además del caso
      event.preventDefault();
      setIsOpen(false);
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen]);

  const handleToggle = () => setIsOpen(current => !current);

  const handleJump = (index: number) => {
    setIsOpen(false);
    ref.current
      ?.closest('[data-case-story]')
      ?.dispatchEvent(new CustomEvent(STORY_JUMP_EVENT, { detail: index }));
  };

  return { ref, section, isOpen, handleToggle, handleJump };
}
