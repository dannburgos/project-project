'use client';

import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoIcon } from '../atoms/pulso-icon';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';

// Pantalla 6 · Desembolso: certeza de cuánto llegó, dónde está la plata y qué
// sigue. Cierra el momento de la oferta
export function PulsoDisbursementScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.disbursement;

  return (
    <>
      <PulsoHeader title={copy.title} step={pulsoMessages.common.stepThree} />
      <div className="pl-body">
        <div className="pl-center pl-center--top">
          <span className="pl-ring pl-ring--pop">
            <PulsoIcon name="check" />
          </span>
          <PulsoText variant="subtitle">{copy.headline}</PulsoText>
          <PulsoText variant="figure">{copy.amount}</PulsoText>
          <PulsoText variant="body" tone="muted">
            {copy.where}
          </PulsoText>
        </div>
        <PulsoCard>
          <PulsoText variant="label" tone="muted">
            {copy.nextTitle}
          </PulsoText>
          <PulsoRow icon="percent">
            <PulsoText variant="body">{copy.nextRetention}</PulsoText>
          </PulsoRow>
          <PulsoRow icon="bell">
            <PulsoText variant="body">{copy.nextAlert}</PulsoText>
          </PulsoRow>
        </PulsoCard>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('home')}
          hotspot="disbursement-home"
        >
          {copy.action}
        </PulsoButton>
      </div>
    </>
  );
}
