import { PULSO_WEEK_BARS } from '../../example-data';
import { pulsoMessages } from '../../messages';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoWeekChart } from '../atoms/pulso-week-chart';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';

// Ventas: lo que vendió el comercio y, en cada venta, lo que se descuenta para
// Pulso. Hace visible que el pago sigue el ritmo de las ventas
export function PulsoSalesScreen() {
  const copy = pulsoMessages.sales;

  return (
    <>
      <PulsoHeader title={copy.title} />
      <div className="pl-body">
        <PulsoCard>
          <div>
            <PulsoText variant="label" tone="muted">
              {copy.todayLabel}
            </PulsoText>
            <PulsoText variant="figure">{copy.todayValue}</PulsoText>
          </div>
          <PulsoText variant="note" tone="muted">
            {copy.weekLabel}
          </PulsoText>
          <PulsoWeekChart bars={PULSO_WEEK_BARS.normal} />
        </PulsoCard>
        <PulsoCard variant="block">
          <PulsoText variant="note" tone="muted">
            {copy.pulsoLabel}
          </PulsoText>
          <PulsoText variant="subtitle">{copy.pulsoValue}</PulsoText>
          <PulsoText variant="note" tone="muted">
            {copy.pulsoNote}
          </PulsoText>
        </PulsoCard>
        <section>
          <PulsoText variant="label" tone="muted">
            {copy.recent}
          </PulsoText>
          {copy.items.map((item, index) => (
            <PulsoRow
              key={index}
              icon="payment"
              trailing={<PulsoText variant="label">{item.amount}</PulsoText>}
            >
              <PulsoText variant="label">{item.title}</PulsoText>
              <PulsoText variant="note" tone="muted">
                {item.time} · {item.retention}
              </PulsoText>
            </PulsoRow>
          ))}
        </section>
      </div>
    </>
  );
}
