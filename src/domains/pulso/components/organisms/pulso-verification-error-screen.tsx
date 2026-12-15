'use client';

import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoIcon } from '../atoms/pulso-icon';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';

// Estado de la verificación: la causa en lenguaje simple, un reintento guiado
// y ayuda humana. Nunca culpa al comercio
export function PulsoVerificationErrorScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.verificationError;

  return (
    <>
      <PulsoHeader
        title={pulsoMessages.verification.title}
        step={pulsoMessages.common.stepTwo}
        onBack={() => onNavigate?.('back')}
      />
      <div className="pl-body pl-body--center">
        <div className="pl-center">
          <span className="pl-ring pl-ring--error">
            <PulsoIcon name="alert" />
          </span>
          <PulsoText variant="title" as="h3">
            {copy.title}
          </PulsoText>
          <PulsoText variant="body" tone="muted">
            {copy.text}
          </PulsoText>
        </div>
        <PulsoCard variant="block">
          <PulsoRow icon="sun">
            <PulsoText variant="body">{copy.tipLight}</PulsoText>
          </PulsoRow>
          <PulsoRow icon="user">
            <PulsoText variant="body">{copy.tipFace}</PulsoText>
          </PulsoRow>
        </PulsoCard>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('verification')}
          hotspot="verification-retry"
        >
          {copy.retry}
        </PulsoButton>
        <PulsoButton variant="secondary" icon="chat">
          {copy.human}
        </PulsoButton>
      </div>
    </>
  );
}
