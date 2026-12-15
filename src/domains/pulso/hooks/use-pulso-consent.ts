'use client';

import { useState } from 'react';

// Resumen del crédito: el botón se activa solo tras aceptar, y la tasa y lo
// legal se abren y se cierran
export function usePulsoConsent() {
  const [isAccepted, setIsAccepted] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);

  return {
    isAccepted,
    isLegalOpen,
    toggleAccepted: () => setIsAccepted(current => !current),
    toggleLegal: () => setIsLegalOpen(current => !current)
  };
}
