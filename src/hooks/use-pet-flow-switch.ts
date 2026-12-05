'use client';

import { useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Qué user flow se está viendo en celular
export function usePetFlowSwitch() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    // Los flujos no miden lo mismo: se recalculan las animaciones de abajo
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return { selectedIndex, handleSelect };
}
