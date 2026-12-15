'use client';

import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoProgressBar } from '../atoms/pulso-progress-bar';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHomeHeader } from '../molecules/pulso-home-header';
import { PulsoRow } from '../molecules/pulso-row';

// Inicio sin oferta: el comercio aún no cumple los 90 días y ve cuánto le falta
export function PulsoHomeIneligible({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.home;

  return (
    <>
      <PulsoHomeHeader
        onOpenNotifications={() => onNavigate?.('notifications')}
      />
      <div className="pl-body">
        <PulsoCard>
          <PulsoChip>{copy.ineligible.chip}</PulsoChip>
          <PulsoText variant="subtitle" as="h3">
            {copy.ineligible.title}
          </PulsoText>
          <PulsoText variant="body" tone="muted">
            {copy.ineligible.text}
          </PulsoText>
          <PulsoProgressBar
            percent={73}
            label={copy.ineligible.progressLabel}
          />
          <PulsoText variant="label">
            {copy.ineligible.progressLabel}{' '}
            <span className="pl-text--muted">
              {copy.ineligible.progressRest}
            </span>
          </PulsoText>
        </PulsoCard>
        <PulsoCard variant="block">
          <PulsoText variant="label">{copy.ineligible.tipsTitle}</PulsoText>
          <PulsoRow icon="qr" isPlain>
            <PulsoText variant="body">{copy.ineligible.tip}</PulsoText>
          </PulsoRow>
        </PulsoCard>
        <PulsoCard variant="block">
          <PulsoText variant="label">{copy.salesToday}</PulsoText>
          <PulsoText variant="title">{copy.salesTodayValue}</PulsoText>
        </PulsoCard>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('charge')}
          hotspot="ineligible-charge"
        >
          {copy.ineligible.action}
        </PulsoButton>
      </div>
    </>
  );
}
