'use client';

import { PULSO_WEEK_BARS } from '../../example-data';
import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoWeekChart } from '../atoms/pulso-week-chart';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHomeHeader } from '../molecules/pulso-home-header';
import { PulsoRow } from '../molecules/pulso-row';

// Inicio con oferta: las ventas del día y, debajo, la tarjeta del Pulso
// preaprobado que abre el detalle de la oferta
export function PulsoHomeOffer({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.home;

  return (
    <>
      <PulsoHomeHeader
        hasNotice
        onOpenNotifications={() => onNavigate?.('notifications')}
      />
      <div className="pl-body">
        <PulsoCard>
          <PulsoText variant="label" tone="muted">
            {copy.salesToday}
          </PulsoText>
          <PulsoText variant="figure">{copy.salesTodayValue}</PulsoText>
          <PulsoWeekChart bars={PULSO_WEEK_BARS.normal} />
        </PulsoCard>
        <PulsoCard variant="offer" className="pl-card--appear">
          <PulsoChip tone="mint">{copy.offer.chip}</PulsoChip>
          <PulsoText variant="subtitle" as="h3">
            {copy.offer.title}
          </PulsoText>
          <PulsoText variant="title">{copy.offer.amount}</PulsoText>
          <PulsoText variant="body" tone="muted">
            {copy.offer.text}
          </PulsoText>
          <PulsoButton
            onClick={() => onNavigate?.('offerDetail')}
            hotspot="offer-open"
          >
            {copy.offer.action}
          </PulsoButton>
        </PulsoCard>
        <section>
          <PulsoText variant="label" tone="muted">
            {copy.offer.latestSales}
          </PulsoText>
          <PulsoRow
            icon="qr"
            trailing={
              <PulsoText variant="body" tone="positive">
                {copy.offer.saleQrAmount}
              </PulsoText>
            }
          >
            <PulsoText variant="label">{copy.offer.saleQr}</PulsoText>
            <PulsoText variant="note" tone="muted">
              {copy.offer.saleQrTime}
            </PulsoText>
          </PulsoRow>
          <PulsoRow
            icon="qr"
            trailing={
              <PulsoText variant="body" tone="positive">
                {copy.offer.saleBreBAmount}
              </PulsoText>
            }
          >
            <PulsoText variant="label">{copy.offer.saleBreB}</PulsoText>
            <PulsoText variant="note" tone="muted">
              {copy.offer.saleBreBTime}
            </PulsoText>
          </PulsoRow>
        </section>
      </div>
    </>
  );
}
