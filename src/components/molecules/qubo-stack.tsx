'use client';

import type { ReactNode } from 'react';

import { useQuboStack } from '@/hooks/use-qubo-stack';

type QuboStackProps = {
  children: ReactNode;
};

// Capítulo apilado: el titular fijo arriba y, debajo, un escenario quieto
// donde el contenido base (qb-stack__base) se apaga con el scroll y en su
// lugar aparece el de adelante (qb-stack__front)
export function QuboStack({ children }: QuboStackProps) {
  const { ref } = useQuboStack();

  return (
    <div ref={ref} className="qb-stack">
      {children}
    </div>
  );
}
