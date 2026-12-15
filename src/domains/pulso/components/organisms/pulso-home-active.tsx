'use client';

import { PULSO_CREDIT } from '../../example-data';
import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoProgressBar } from '../atoms/pulso-progress-bar';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHomeHeader } from '../molecules/pulso-home-header';
import { PulsoRow } from '../molecules/pulso-row';
import { PulsoToast } from '../molecules/pulso-toast';

// Inicio con el crédito activo: el avance del Pulso a la vista, sin buscarlo,
// y un aviso cada vez que una venta abona
export function PulsoHomeActive({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.home;

  return (
    <>
      <PulsoHomeHeader
        onOpenNotifications={() => onNavigate?.('notifications')}
      />
      <div className="pl-body">
        <button
          type="button"
          className="pl-card-button"
          onClick={() => onNavigate?.('creditDetail')}
          data-pulso-hotspot="credit-card"
        >
          <PulsoCard>
            <div className="pl-row pl-row--plain pl-row--short">
              <PulsoText variant="label" className="pl-row__content">
                {copy.active.title}
              </PulsoText>
              <PulsoChip tone="mint">{copy.active.chip}</PulsoChip>
            </div>
            <PulsoText variant="figure">{copy.active.amount}</PulsoText>
            <PulsoProgressBar
              percent={PULSO_CREDIT.paidPercent}
              label={copy.active.progressLabel}
            />
            <PulsoText variant="label">{copy.active.progressLabel}</PulsoText>
            <div className="pl-row pl-row--plain">
              <div className="pl-row__content">
                <PulsoText variant="note" tone="muted">
                  {copy.active.paid}
                </PulsoText>
                <PulsoText variant="label">{copy.active.paidValue}</PulsoText>
              </div>
              <div className="pl-row__content">
                <PulsoText variant="note" tone="muted">
                  {copy.active.remaining}
                </PulsoText>
                <PulsoText variant="label">
                  {copy.active.remainingValue}
                </PulsoText>
              </div>
            </div>
          </PulsoCard>
        </button>
        <PulsoCard>
          <PulsoText variant="label" tone="muted">
            {copy.salesToday}
          </PulsoText>
          <PulsoText variant="title">{copy.salesTodayValue}</PulsoText>
          <PulsoRow
            icon="qr"
            isPlain
            trailing={
              <div className="pl-row__aside">
                <PulsoText variant="body" tone="positive">
                  {copy.active.saleQrAmount}
                </PulsoText>
                <PulsoText variant="note" tone="muted">
                  {copy.active.saleQrPayment}
                </PulsoText>
              </div>
            }
          >
            <PulsoText variant="label">{copy.active.saleQr}</PulsoText>
            <PulsoText variant="note" tone="muted">
              {copy.active.saleQrTime}
            </PulsoText>
          </PulsoRow>
        </PulsoCard>
      </div>
      <PulsoToast icon="check">{copy.active.toast}</PulsoToast>
    </>
  );
}
