'use client';

import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';

// Centro de avisos: la lista que abre la campana, donde también queda la
// alerta de ventas a la baja
export function PulsoNotificationsScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.notifications;

  return (
    <>
      <PulsoHeader title={copy.title} onBack={() => onNavigate?.('back')} />
      <div className="pl-body pl-body--list">
        {copy.items.map(item => (
          <PulsoRow
            key={item.title}
            icon={item.icon}
            iconTone={item.icon === 'alert' ? 'amber' : 'mint'}
            trailing={
              item.isNew ? (
                <PulsoChip tone="mint">{copy.newLabel}</PulsoChip>
              ) : null
            }
          >
            <PulsoText variant="label">{item.title}</PulsoText>
            <PulsoText variant="note" tone="muted">
              {item.text}
            </PulsoText>
          </PulsoRow>
        ))}
      </div>
    </>
  );
}
