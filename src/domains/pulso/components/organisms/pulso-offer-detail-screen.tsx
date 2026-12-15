'use client';

import { PULSO_OFFER } from '../../example-data';
import { usePulsoOfferAmount } from '../../hooks/use-pulso-offer-amount';
import { pulsoMessages } from '../../messages';
import { formatPesos } from '../../pulso-money.util';
import type {
  PulsoHotspotKey,
  PulsoScreenProps
} from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoIconBadge } from '../atoms/pulso-icon-badge';
import { PulsoIcon } from '../atoms/pulso-icon';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';

// Zona tocable de cada monto rápido
const AMOUNT_HOTSPOTS: Record<number, PulsoHotspotKey> = {
  500_000: 'amount-500',
  1_000_000: 'amount-1000',
  2_000_000: 'amount-2000'
};

// Pantalla 2 · Detalle de la oferta (héroe): el costo se lee en pesos, sin
// tasas. El total a devolver se recalcula al mover el selector
export function PulsoOfferDetailScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.offerDetail;
  const { amount, total, fee, setAmount, lower, raise } = usePulsoOfferAmount();

  return (
    <>
      <PulsoHeader title={copy.title} onBack={() => onNavigate?.('back')} />
      <div className="pl-body">
        <section>
          <PulsoText variant="label" tone="muted">
            {copy.youReceive}
          </PulsoText>
          <PulsoText variant="figure">{formatPesos(amount)}</PulsoText>
        </section>
        <PulsoCard>
          <div className="pl-row pl-row--tall">
            <PulsoText variant="label" tone="muted" className="pl-row__content">
              {copy.youReturn}
            </PulsoText>
            <PulsoText variant="subtitle">{formatPesos(total)}</PulsoText>
          </div>
          <div className="pl-row pl-row--tall">
            <PulsoText variant="label" tone="muted" className="pl-row__content">
              {copy.fee}
            </PulsoText>
            <PulsoText variant="label">{formatPesos(fee)}</PulsoText>
          </div>
          <div className="pl-row pl-row--tall">
            <PulsoText variant="label" tone="muted" className="pl-row__content">
              {copy.paidWith}
            </PulsoText>
            <PulsoChip tone="mint">{copy.retention}</PulsoChip>
          </div>
        </PulsoCard>
        <PulsoCard variant="block">
          <PulsoText variant="label">{copy.amountLabel}</PulsoText>
          <div className="pl-stepper">
            <button
              type="button"
              className="pl-round-button"
              aria-label={copy.lower}
              onClick={lower}
              data-pulso-hotspot="amount-minus"
            >
              <PulsoIcon name="minus" />
            </button>
            <input
              type="range"
              className="pl-range"
              min={PULSO_OFFER.min}
              max={PULSO_OFFER.max}
              step={PULSO_OFFER.step}
              value={amount}
              aria-label={copy.rangeLabel}
              onChange={event => setAmount(Number(event.target.value))}
            />
            <button
              type="button"
              className="pl-round-button"
              aria-label={copy.raise}
              onClick={raise}
              data-pulso-hotspot="amount-plus"
            >
              <PulsoIcon name="plus" />
            </button>
          </div>
          <div className="pl-chips" role="group" aria-label={copy.quickLabel}>
            {PULSO_OFFER.quickAmounts.map(value => (
              <button
                key={value}
                type="button"
                className="pl-chip pl-chip--choice"
                aria-pressed={value === amount}
                onClick={() => setAmount(value)}
                data-pulso-hotspot={AMOUNT_HOTSPOTS[value]}
                data-pulso-on={value === amount}
              >
                {formatPesos(value)}
              </button>
            ))}
          </div>
          <PulsoText variant="note" tone="muted">
            {copy.cap}
          </PulsoText>
        </PulsoCard>
        <div className="pl-row pl-row--plain">
          <PulsoIconBadge icon="calendar" />
          <PulsoText variant="label" className="pl-row__content">
            {copy.term}
          </PulsoText>
        </div>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('howItPays')}
          hotspot="offer-continue"
        >
          {copy.action}
        </PulsoButton>
      </div>
    </>
  );
}
