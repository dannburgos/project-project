'use client';

import { usePulsoDayType } from '../../hooks/use-pulso-day-type';
import { pulsoMessages } from '../../messages';
import { formatPesos } from '../../pulso-money.util';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';
import { PulsoSegment } from '../molecules/pulso-segment';

// Pantalla 3 · Así se paga (héroe): quita el miedo a la cuota con la misma
// regla sobre un día bueno y uno malo
export function PulsoHowItPaysScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.howItPays;
  const { dayType, setDayType, sale, retention, kept } = usePulsoDayType();

  return (
    <>
      <PulsoHeader title={copy.title} onBack={() => onNavigate?.('back')} />
      <div className="pl-body">
        <PulsoSegment
          label={copy.dayLabel}
          value={dayType}
          options={[
            { value: 'good', label: copy.goodDay, hotspot: 'day-good' },
            { value: 'bad', label: copy.badDay, hotspot: 'day-bad' }
          ]}
          onChange={setDayType}
        />
        <PulsoCard>
          <div>
            <PulsoText variant="label" tone="muted">
              {copy.sale}
            </PulsoText>
            <PulsoText variant="figure">{formatPesos(sale)}</PulsoText>
          </div>
          <div className="pl-split" aria-hidden="true">
            <i className="pl-split__part" style={{ width: '8%' }} />
            <i className="pl-split__rest" />
          </div>
          <PulsoRow
            icon="percent"
            trailing={
              <PulsoText variant="label">{formatPesos(retention)}</PulsoText>
            }
          >
            <PulsoText variant="body">{copy.forPulso}</PulsoText>
          </PulsoRow>
          <PulsoRow
            icon="home"
            trailing={
              <PulsoText variant="label" tone="positive">
                {formatPesos(kept)}
              </PulsoText>
            }
          >
            <PulsoText variant="body">{copy.yours}</PulsoText>
          </PulsoRow>
        </PulsoCard>
        <PulsoText variant="subtitle">
          {dayType === 'good' ? copy.goodLine : copy.badLine}
        </PulsoText>
        <PulsoCard variant="block">
          <PulsoRow icon="calendar" isPlain>
            <PulsoText variant="note" tone="muted">
              {copy.minimum}
            </PulsoText>
          </PulsoRow>
        </PulsoCard>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('summary')}
          hotspot="how-continue"
        >
          {copy.action}
        </PulsoButton>
      </div>
    </>
  );
}
