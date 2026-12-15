'use client';

import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoChip } from '../atoms/pulso-chip';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoHeader } from '../molecules/pulso-header';
import { PulsoRow } from '../molecules/pulso-row';

// Pantalla 5 · Verificación de identidad: selfie guiada, sin documentos. La
// cámara es una caja con el óvalo de encuadre
export function PulsoVerificationScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.verification;

  return (
    <>
      <PulsoHeader
        title={copy.title}
        step={pulsoMessages.common.stepTwo}
        onBack={() => onNavigate?.('back')}
      />
      <div className="pl-body">
        <PulsoText variant="body">{copy.text}</PulsoText>
        <div className="pl-camera">
          <div className="pl-camera__oval" aria-hidden="true" />
          <span className="pl-camera__caption">{copy.camera}</span>
        </div>
        <div className="pl-chips">
          <PulsoChip tone="mint" icon="check">
            {copy.goodLight}
          </PulsoChip>
          <PulsoChip tone="mint" icon="check">
            {copy.faceCentered}
          </PulsoChip>
        </div>
        <PulsoRow icon="shield" isPlain>
          <PulsoText variant="note" tone="muted">
            {copy.privacy}
          </PulsoText>
        </PulsoRow>
      </div>
      <div className="pl-footer">
        <PulsoButton
          onClick={() => onNavigate?.('disbursement')}
          hotspot="selfie"
        >
          {copy.action}
        </PulsoButton>
      </div>
    </>
  );
}
