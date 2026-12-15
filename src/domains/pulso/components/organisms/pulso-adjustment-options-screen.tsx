'use client';

import { cn } from '@/lib/utils';

import { usePulsoAdjustment } from '../../hooks/use-pulso-adjustment';
import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoAdjustmentOption } from './pulso-adjustment-option';

// Pantalla 10 · Opciones de ajuste (héroe): salidas sin culpa. Pausar el mínimo
// o extender el plazo, con el comparador antes y después. Nada viene
// preseleccionado
export function PulsoAdjustmentOptionsScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.adjustmentOptions;
  const { selected, select } = usePulsoAdjustment();

  return (
    <>
      <PulsoHeader title={copy.title} onBack={() => onNavigate?.('back')} />
      <div className="pl-body">
        <PulsoText variant="body">{copy.text}</PulsoText>
        <PulsoAdjustmentOption
          value="pause"
          icon="pause"
          tone="amber"
          title={copy.pause.title}
          rows={[
            {
              label: copy.minimum,
              before: copy.pause.minimumBefore,
              after: copy.pause.minimumAfter
            },
            {
              label: copy.ends,
              before: copy.pause.endsBefore,
              after: copy.pause.endsAfter
            },
            {
              label: copy.total,
              before: copy.pause.total,
              after: copy.pause.total
            }
          ]}
          isSelected={selected === 'pause'}
          onSelect={select}
        />
        <PulsoAdjustmentOption
          value="extend"
          icon="calendar"
          tone="mint"
          title={copy.extend.title}
          rows={[
            {
              label: copy.minimum,
              before: copy.extend.minimumBefore,
              after: copy.extend.minimumAfter
            },
            {
              label: copy.ends,
              before: copy.extend.endsBefore,
              after: copy.extend.endsAfter
            },
            {
              label: copy.total,
              before: copy.extend.total,
              after: copy.extend.total
            }
          ]}
          isSelected={selected === 'extend'}
          onSelect={select}
        />
      </div>
      <div className="pl-footer">
        <PulsoButton
          hotspot="adjust-confirm"
          isDisabled={selected === null}
          onClick={() => onNavigate?.('adjustmentConfirmed')}
        >
          {copy.action}
        </PulsoButton>
        <p
          className={cn(
            'pl-footer__hint',
            selected !== null && 'pl-footer__hint--hidden'
          )}
        >
          {copy.why}
        </p>
      </div>
    </>
  );
}
