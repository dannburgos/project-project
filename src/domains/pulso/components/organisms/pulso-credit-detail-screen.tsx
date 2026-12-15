import { PULSO_CREDIT } from '../../example-data';
import { pulsoMessages } from '../../messages';
import { PulsoProgressBar } from '../atoms/pulso-progress-bar';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';

// Pantalla 8 · Detalle del crédito: control total, con lo pagado, lo que falta,
// la fecha estimada que sigue el ritmo de ventas y los movimientos
export function PulsoCreditDetailScreen() {
  const copy = pulsoMessages.creditDetail;

  return (
    <>
      <PulsoHeader title={copy.title} hasHelp />
      <div className="pl-body">
        <PulsoCard>
          <div>
            <PulsoText variant="label" tone="muted">
              {copy.paidTitle}
            </PulsoText>
            <PulsoText variant="figure">{copy.paidValue}</PulsoText>
            <PulsoText variant="body" tone="muted">
              {copy.ofTotal}
            </PulsoText>
          </div>
          <PulsoProgressBar
            percent={PULSO_CREDIT.paidPercent}
            label={pulsoMessages.home.active.progressLabel}
          />
        </PulsoCard>
        <div className="pl-pair">
          <PulsoCard variant="block">
            <PulsoText variant="note" tone="muted">
              {copy.remaining}
            </PulsoText>
            <PulsoText variant="subtitle">{copy.remainingValue}</PulsoText>
          </PulsoCard>
          <PulsoCard variant="block">
            <PulsoText variant="note" tone="muted">
              {copy.endsIn}
            </PulsoText>
            <PulsoText variant="subtitle">{copy.endsInValue}</PulsoText>
          </PulsoCard>
        </div>
        <PulsoText variant="note" tone="muted" className="pl-text--tuck">
          {copy.estimateNote}
        </PulsoText>
        <section>
          <PulsoText variant="label" tone="muted">
            {copy.movements}
          </PulsoText>
          {copy.payments.map((payment, index) => (
            <PulsoRow
              key={index}
              icon="payment"
              trailing={<PulsoText variant="label">{payment.amount}</PulsoText>}
            >
              <PulsoText variant="label">{payment.title}</PulsoText>
              <PulsoText variant="note" tone="muted">
                {payment.time}
              </PulsoText>
            </PulsoRow>
          ))}
        </section>
      </div>
    </>
  );
}
