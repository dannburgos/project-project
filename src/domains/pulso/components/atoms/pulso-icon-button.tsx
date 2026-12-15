import { cn } from '@/lib/utils';

import type { PulsoHotspotKey, PulsoIconName } from '../../types/pulso.types';
import { PulsoIcon } from './pulso-icon';

type PulsoIconButtonProps = {
  label: string;
  icon?: PulsoIconName;
  // Letra del avatar: sustituye al ícono
  initial?: string;
  hasDot?: boolean;
  onClick?: () => void;
  hotspot?: PulsoHotspotKey;
};

// Botón redondo de 48 px de la barra superior: volver, campana, avatar, ayuda
export function PulsoIconButton({
  label,
  icon,
  initial,
  hasDot = false,
  onClick,
  hotspot
}: PulsoIconButtonProps) {
  return (
    <button
      type="button"
      className={cn('pl-icon-button', initial && 'pl-icon-button--avatar')}
      aria-label={label}
      onClick={onClick}
      data-pulso-hotspot={hotspot}
    >
      {initial ?? (icon && <PulsoIcon name={icon} />)}
      {hasDot && <i className="pl-icon-button__dot" aria-hidden="true" />}
    </button>
  );
}
