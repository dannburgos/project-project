import { cn } from '@/lib/utils';

import type { PulsoIconName } from '../../types/pulso.types';
import { PulsoIcon } from './pulso-icon';

type PulsoIconBadgeProps = {
  icon: PulsoIconName;
  tone?: 'mint' | 'amber' | 'error';
};

// Ícono sobre un cuadrado de vidrio: marca cada fila de una lista
export function PulsoIconBadge({ icon, tone = 'mint' }: PulsoIconBadgeProps) {
  return (
    <span className={cn('pl-badge', `pl-badge--${tone}`)}>
      <PulsoIcon name={icon} />
    </span>
  );
}
