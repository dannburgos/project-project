'use client';

import { useEffect, useRef } from 'react';

// Solo en equipos con mouse: en pantallas táctiles no hay cursor que mostrar
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

// Cursor propio: la flecha con «Tú» va pegada al puntero, con la punta justo
// donde está. Se mueve fuera de React (con variables CSS) para que sea fluido.
export function useCustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    // En desarrollo se deja la flecha del sistema: dentro del previsualizador
    // el cursor propio puede no aparecer y no se ve dónde se hace clic
    if (process.env.NODE_ENV === 'development') return;
    if (!window.matchMedia(FINE_POINTER_QUERY).matches) return;

    const root = document.documentElement;
    // Oculta la flecha del sistema solo cuando el cursor propio ya funciona
    root.classList.add('has-custom-cursor');
    let hasMoved = false;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      cursor.style.setProperty('--cursor-x', `${event.clientX}px`);
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`);
      // La primera vez aparece donde está el puntero, sin viajar desde una
      // esquina
      if (!hasMoved) {
        hasMoved = true;
        cursor.dataset.visible = 'true';
      }
    };

    // Se esconde al salir de la ventana y vuelve al entrar
    const handleLeave = () => {
      cursor.dataset.visible = 'false';
    };
    const handleEnter = () => {
      if (hasMoved) cursor.dataset.visible = 'true';
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true
    });
    root.addEventListener('mouseleave', handleLeave);
    root.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      root.removeEventListener('mouseleave', handleLeave);
      root.removeEventListener('mouseenter', handleEnter);
      root.classList.remove('has-custom-cursor');
    };
  }, []);

  return { cursorRef };
}
