'use client';

import { useState } from 'react';

import type { PulsoAdjustmentKey } from '../types/pulso.types';

// Opciones de ajuste: nada viene preseleccionado, el botón se activa al elegir
export function usePulsoAdjustment() {
  const [selected, setSelected] = useState<PulsoAdjustmentKey | null>(null);

  return { selected, select: setSelected };
}
