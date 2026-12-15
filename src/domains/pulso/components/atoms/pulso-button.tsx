import { cn } from '@/lib/utils';

import { PulsoIcon } from './pulso-icon';
import type { PulsoHotspotKey, PulsoIconName } from '../../types/pulso.types';

type PulsoButtonProps = {
  variant?: 'primary' | 'secondary' | 'text';
  icon?: PulsoIconName;
  isDisabled?: boolean;
  isCompact?: boolean;
  onClick?: () => void;
  hotspot?: PulsoHotspotKey;
  children: React.ReactNode;
};

// Botón en píldora: el principal lleva el gradiente de marca
export function PulsoButton({
  variant = 'primary',
  icon,
  isDisabled = false,
  isCompact = false,
  onClick,
  hotspot,
  children
}: PulsoButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'pl-button',
        `pl-button--${variant}`,
        isCompact && 'pl-button--compact'
      )}
      disabled={isDisabled}
      onClick={onClick}
      data-pulso-hotspot={hotspot}
    >
      {icon && <PulsoIcon name={icon} />}
      {children}
    </button>
  );
}
