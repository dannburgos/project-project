'use client';

import { useState } from 'react';

// Cuenta cuántas veces se repitió cada aviso: el número sirve de "key" para
// volver a montar el aviso y que su animación de entrada corra otra vez
export function useQuboDsReplay() {
  const [plays, setPlays] = useState<Record<string, number>>({});

  const handleReplay = (id: string) =>
    setPlays(current => ({ ...current, [id]: (current[id] ?? 0) + 1 }));

  const getPlay = (id: string) => plays[id] ?? 0;

  return { getPlay, handleReplay };
}
