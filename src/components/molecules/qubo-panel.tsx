import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type QuboPanelProps = {
  className?: string;
  children: ReactNode;
};

// Panel del caso: un tramo de contenido sobre el fondo negro, sin contenedor
export function QuboPanel({ className, children }: QuboPanelProps) {
  return <div className={cn('qb-panel', className)}>{children}</div>;
}
