'use client';

import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoIcon } from '../atoms/pulso-icon';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';

// Pantalla 11 · Confirmación del ajuste: tranquilidad con el nuevo plan y la
// próxima revisión, con un check que aparece animado
export function PulsoAdjustmentConfirmedScreen({
  onNavigate
}: PulsoScreenProps) {
  const copy = pulsoMessages.adjustmentConfirmed;

  const lines = [
    {
      icon: 'pause',
      tone: 'amber',
      label: copy.minimum,
      value: copy.minimumValue
    },
    { icon: 'credit', tone: 'mint', label: copy.total, value: copy.totalValue },
    {
      icon: 'calendar',
      tone: 'mint',
      label: copy.review,
      value: copy.reviewValue
    }
  ] as const;

  return (
    <>
      <PulsoHeader title={copy.title} />
      <div className="pl-body">
        <div className="pl-center pl-center--top">
          <span className="pl-ring pl-ring--pop">
            <PulsoIcon name="check" />
          </span>
          <PulsoText variant="title" as="h3">
            {copy.headline}
          </PulsoText>
          <PulsoText variant="body" tone="muted">
            {copy.text}
          </PulsoText>
        </div>
        <PulsoCard>
          <PulsoText variant="label" tone="muted">
            {copy.planTitle}
          </PulsoText>
          {lines.map(line => (
            <PulsoRow
              key={line.label}
              icon={line.icon}
              iconTone={line.tone}
              trailing={<PulsoText variant="label">{line.value}</PulsoText>}
            >
              <PulsoText variant="body">{line.label}</PulsoText>
            </PulsoRow>
          ))}
        </PulsoCard>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('home')}
          hotspot="confirmed-home"
        >
          {copy.action}
        </PulsoButton>
      </div>
    </>
  );
}
