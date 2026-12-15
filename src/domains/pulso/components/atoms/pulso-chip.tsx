import { cn } from '@/lib/utils';

import { PulsoIcon } from './pulso-icon';
import type { PulsoIconName } from '../../types/pulso.types';

type PulsoChipProps = {
  tone?: 'neutral' | 'mint' | 'amber' | 'error';
  icon?: PulsoIconName;
  className?: string;
  children: React.ReactNode;
};

// Etiqueta corta: estado del crédito, porcentaje o confirmación
export function PulsoChip({
  tone = 'neutral',
  icon,
  className,
  children
}: PulsoChipProps) {
  return (
    <span className={cn('pl-chip', `pl-chip--${tone}`, className)}>
      {icon && <PulsoIcon name={icon} className="pl-icon--small" />}
      {children}
    </span>
  );
}
