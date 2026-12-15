'use client';

import { PULSO_CREDIT, PULSO_WEEK_BARS } from '../../example-data';
import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoProgressBar } from '../atoms/pulso-progress-bar';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoWeekChart } from '../atoms/pulso-week-chart';
import { PulsoAlertBanner } from '../molecules/pulso-alert-banner';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHomeHeader } from '../molecules/pulso-home-header';
import { PulsoPush } from '../molecules/pulso-push';

type PulsoHomeAlertProps = PulsoScreenProps & {
  // La notificación cae sobre el inicio (solo al llegar la alerta)
  isPushVisible?: boolean;
};

// Inicio con alerta: Qubo avisa antes de que haya mora, con el banner ámbar y
// el gráfico de la semana cayendo
export function PulsoHomeAlert({
  isPushVisible = false,
  onNavigate
}: PulsoHomeAlertProps) {
  const copy = pulsoMessages.home;

  return (
    <>
      {isPushVisible && (
        <PulsoPush
          source={copy.alert.pushSource}
          title={copy.alert.pushTitle}
          text={copy.alert.pushText}
        />
      )}
      <PulsoHomeHeader
        hasNotice
        onOpenNotifications={() => onNavigate?.('notifications')}
      />
      <div className="pl-body">
        <PulsoAlertBanner
          title={copy.alert.bannerTitle}
          text={copy.alert.bannerText}
          action={copy.alert.bannerAction}
          onAction={() => onNavigate?.('adjustmentOptions')}
        />
        <PulsoCard>
          <div className="pl-row pl-row--plain pl-row--short">
            <PulsoText variant="label" className="pl-row__content">
              {copy.active.title}
            </PulsoText>
            <PulsoChip tone="amber">{copy.alert.chip}</PulsoChip>
          </div>
          <PulsoText variant="figure">{copy.active.amount}</PulsoText>
          <PulsoProgressBar
            percent={PULSO_CREDIT.paidPercent}
            label={copy.active.progressLabel}
          />
          <PulsoText variant="label">{copy.active.progressLabel}</PulsoText>
        </PulsoCard>
        <PulsoCard variant="block">
          <PulsoText variant="label" tone="muted">
            {copy.alert.weekTitle}
          </PulsoText>
          <PulsoWeekChart bars={PULSO_WEEK_BARS.falling} isFalling />
        </PulsoCard>
      </div>
    </>
  );
}
