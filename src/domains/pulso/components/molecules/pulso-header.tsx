import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoIconButton } from '../atoms/pulso-icon-button';

type PulsoHeaderProps = {
  title: string;
  // "Paso 2 de 3"
  step?: string;
  onBack?: () => void;
  // Ayuda en lugar del paso (detalle del crédito)
  hasHelp?: boolean;
  // El título es la marca de Qubo (onboarding)
  isBrand?: boolean;
};

// Barra superior de una pantalla interna: volver, título y el paso del flujo
export function PulsoHeader({
  title,
  step,
  onBack,
  hasHelp = false,
  isBrand = false
}: PulsoHeaderProps) {
  return (
    <header className="pl-header">
      {onBack !== undefined && (
        <PulsoIconButton
          icon="back"
          label={pulsoMessages.common.back}
          onClick={onBack}
          hotspot="back"
        />
      )}
      <h2
        className={cn('pl-header__title', isBrand && 'pl-header__title--brand')}
      >
        {title}
      </h2>
      {step && (
        <PulsoText variant="label" tone="muted">
          {step}
        </PulsoText>
      )}
      {hasHelp && (
        <PulsoIconButton icon="help" label={pulsoMessages.common.help} />
      )}
    </header>
  );
}
