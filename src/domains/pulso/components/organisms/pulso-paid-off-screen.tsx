'use client';

import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoIcon } from '../atoms/pulso-icon';
import { PulsoProgressBar } from '../atoms/pulso-progress-bar';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';

// Pantalla 12 · Crédito pagado: cierra el ciclo con una celebración breve que
// no bloquea, el historial ganado y una oferta mayor
export function PulsoPaidOffScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.paidOff;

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
        <PulsoProgressBar percent={100} label={copy.progressLabel} />
        <PulsoCard variant="block">
          <PulsoRow icon="chart" isPlain>
            <PulsoText variant="body">{copy.history}</PulsoText>
          </PulsoRow>
        </PulsoCard>
        <PulsoCard variant="offer">
          <PulsoChip tone="mint">{copy.chip}</PulsoChip>
          <PulsoText variant="title">{copy.amount}</PulsoText>
          <PulsoText variant="body" tone="muted">
            {copy.offerText}
          </PulsoText>
        </PulsoCard>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('home')}
          hotspot="paid-off-action"
        >
          {copy.action}
        </PulsoButton>
        <PulsoButton
          variant="text"
          onClick={() => onNavigate?.('home')}
          hotspot="paid-off-later"
        >
          {copy.later}
        </PulsoButton>
      </div>
    </>
  );
}
