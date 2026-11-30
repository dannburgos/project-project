'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type UseNotFoundSceneOptions = {
  promptVerb: string;
  // A qué milisegundo aparece cada mensaje de Ana y Leo
  chatTimes: readonly number[];
};

// Lo que pasa en la 404: el prompt escribe solo «Genera la página /…» con la
// dirección que se pidió y falla; Ana y Leo comentan con su cursor chat; y
// tu flecha «Tú» sigue al mouse (en pantallas táctiles no aparece).
export function useNotFoundScene({
  promptVerb,
  chatTimes
}: UseNotFoundSceneOptions) {
  const pathname = usePathname();
  const prompt = `${promptVerb} ${pathname}`;
  const [typed, setTyped] = useState(0);
  const [isFailed, setIsFailed] = useState(false);
  const [shown, setShown] = useState(0);
  const cursorRef = useRef<HTMLDivElement>(null);

  // El prompt se escribe, espera un instante y muestra el error
  useEffect(() => {
    const isReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const timers: number[] = [];
    if (isReduced) {
      timers.push(
        window.setTimeout(() => {
          setTyped(prompt.length);
          setIsFailed(true);
        }, 0)
      );
    } else {
      for (let count = 1; count <= prompt.length; count++) {
        timers.push(window.setTimeout(() => setTyped(count), 500 + count * 28));
      }
      timers.push(
        window.setTimeout(
          () => setIsFailed(true),
          500 + prompt.length * 28 + 420
        )
      );
    }
    chatTimes.forEach((time, index) => {
      timers.push(window.setTimeout(() => setShown(index + 1), time));
    });
    return () => timers.forEach(timer => window.clearTimeout(timer));
  }, [prompt, chatTimes]);

  // Tu cursor sigue al mouse
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia('(pointer: coarse)').matches) return;
    let frameId = 0;
    const handleMove = (event: PointerEvent) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        cursor.dataset.on = 'true';
        cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      });
    };
    const handleLeave = () => {
      cursor.dataset.on = 'false';
    };
    window.addEventListener('pointermove', handleMove);
    document.documentElement.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return {
    prompt,
    typed,
    isFailed,
    shown,
    cursorRef
  };
}
