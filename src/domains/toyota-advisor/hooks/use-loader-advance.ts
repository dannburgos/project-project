'use client';

import { useEffect, useState } from 'react';

// El loader en el tablero: si se llega a él desde «Ver resultados», vuelve a
// empezar y al terminar pasa a la pantalla del resultado. Devuelve cuántas
// veces ha arrancado, para reiniciar la animación
export function useLoaderAdvance(
  sourceId: string,
  targetId: string,
  duration: number
): number {
  const [run, setRun] = useState(0);

  useEffect(() => {
    let timer: number | undefined;
    const handleHash = () => {
      window.clearTimeout(timer);
      if (window.location.hash !== `#${sourceId}`) return;
      setRun(current => current + 1);
      timer = window.setTimeout(() => {
        window.location.hash = targetId;
      }, duration);
    };
    const first = window.setTimeout(handleHash, 0);
    window.addEventListener('hashchange', handleHash);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', handleHash);
    };
  }, [sourceId, targetId, duration]);

  return run;
}
