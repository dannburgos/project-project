import { cn } from '@/lib/utils';

import type { PulsoIconName } from '../../types/pulso.types';
import { PulsoIconBadge } from '../atoms/pulso-icon-badge';

type PulsoRowProps = {
  icon?: PulsoIconName;
  iconTone?: 'mint' | 'amber' | 'error';
  // Sin la línea que separa filas seguidas
  isPlain?: boolean;
  // Lo que va al final de la fila: un valor o una etiqueta
  trailing?: React.ReactNode;
  children: React.ReactNode;
};

// Una fila de lista: ícono opcional, contenido que crece y un valor al final
export function PulsoRow({
  icon,
  iconTone,
  isPlain = false,
  trailing,
  children
}: PulsoRowProps) {
  return (
    <div className={cn('pl-row', isPlain && 'pl-row--plain')}>
      {icon && <PulsoIconBadge icon={icon} tone={iconTone} />}
      <div className="pl-row__content">{children}</div>
      {trailing}
    </div>
  );
}
