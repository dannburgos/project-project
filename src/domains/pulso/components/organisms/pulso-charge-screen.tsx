'use client';

import { usePulsoChargeMedium } from '../../hooks/use-pulso-charge-medium';
import { pulsoMessages } from '../../messages';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoSegment } from '../molecules/pulso-segment';

// Cobrar con QR o Bre-B: el uso diario de la app, el que alimenta el avance
// del crédito
export function PulsoChargeScreen() {
  const copy = pulsoMessages.charge;
  const { medium, setMedium } = usePulsoChargeMedium();

  return (
    <>
      <PulsoHeader title={copy.title} />
      <div className="pl-body">
        <PulsoSegment
          label={copy.mediumLabel}
          value={medium}
          options={[
            { value: 'qr', label: copy.qr, hotspot: 'charge-qr' },
            { value: 'breB', label: copy.breB, hotspot: 'charge-breb' }
          ]}
          onChange={setMedium}
        />
        <div className="pl-qr">
          {medium === 'qr' ? copy.qrBox : copy.breBBox}
          <br />
          {medium === 'qr' ? copy.qrBoxNote : copy.breBBoxNote}
        </div>
        <PulsoCard variant="block">
          <PulsoText variant="note" tone="muted">
            {copy.amountLabel}
          </PulsoText>
          <PulsoText variant="title">{copy.amount}</PulsoText>
        </PulsoCard>
      </div>
      <div className="pl-footer">
        <PulsoButton>{copy.action}</PulsoButton>
      </div>
    </>
  );
}
