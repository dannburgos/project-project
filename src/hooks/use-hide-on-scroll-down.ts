'use client';

import { useEffect, useState } from 'react';

// Solo en el tope exacto la barra siempre se ve
const TOP_ZONE_PX = 0;
// Basta un movimiento mínimo para cambiar de dirección; solo se ignora el
// temblor de menos de 2 px
const DIRECTION_THRESHOLD_PX = 2;

// Dice si la barra fija debe esconderse: al más mínimo scroll hacia abajo se va, al devolver el
// scroll vuelve, y en el tope siempre está. Con `isLocked` (por ejemplo,
// el menú abierto) se queda visible.
export function useHideOnScrollDown(isLocked: boolean) {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frameId: number | null = null;

    const update = () => {
      frameId = null;
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      if (currentY <= TOP_ZONE_PX) {
        setIsHidden(false);
        lastY = currentY;
        return;
      }
      if (Math.abs(delta) < DIRECTION_THRESHOLD_PX) return;
      setIsHidden(delta > 0);
      lastY = currentY;
    };

    const handleScroll = () => {
      if (frameId === null) frameId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return isHidden && !isLocked;
}
