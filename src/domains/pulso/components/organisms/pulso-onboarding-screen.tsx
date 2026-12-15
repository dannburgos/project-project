'use client';

import { pulsoMessages } from '../../messages';
import type { PulsoIconName, PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoImageBox } from '../molecules/pulso-image-box';
import { PulsoRow } from '../molecules/pulso-row';

const BENEFIT_ICONS: PulsoIconName[] = ['qr', 'chart', 'credit'];

// Onboarding del comercio: bienvenida y tres beneficios antes de usar la app
export function PulsoOnboardingScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.onboarding;

  return (
    <>
      <PulsoHeader
        title={copy.brand}
        step={pulsoMessages.common.stepOne}
        isBrand
      />
      <div className="pl-body">
        <PulsoImageBox className="pl-image-box--hero">
          {copy.image}
        </PulsoImageBox>
        <PulsoText variant="title" as="h3">
          {copy.title}
        </PulsoText>
        <PulsoText variant="body" tone="muted">
          {copy.text}
        </PulsoText>
        <PulsoCard variant="block">
          {copy.benefits.map((benefit, index) => (
            <PulsoRow key={benefit} icon={BENEFIT_ICONS[index]}>
              <PulsoText variant="body">{benefit}</PulsoText>
            </PulsoRow>
          ))}
        </PulsoCard>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('home')}
          hotspot="onboarding-start"
        >
          {copy.action}
        </PulsoButton>
      </div>
    </>
  );
}
