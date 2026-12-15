'use client';

import { cn } from '@/lib/utils';

import { usePulsoConsent } from '../../hooks/use-pulso-consent';
import { pulsoMessages } from '../../messages';
import type { PulsoScreenProps } from '../../types/pulso.types';
import { PulsoButton } from '../atoms/pulso-button';
import { PulsoIcon } from '../atoms/pulso-icon';
import { PulsoText } from '../atoms/pulso-text';
import { PulsoCard } from '../molecules/pulso-card';
import { PulsoHeader } from '../molecules/pulso-header';

// Pantalla 4 · Resumen y consentimiento: resumen simple, lo legal a un toque
// y un botón que solo se activa tras aceptar el uso de las ventas
export function PulsoSummaryScreen({ onNavigate }: PulsoScreenProps) {
  const copy = pulsoMessages.summary;
  const { isAccepted, isLegalOpen, toggleAccepted, toggleLegal } =
    usePulsoConsent();

  const lines = [
    { label: copy.receive, value: copy.receiveValue, isBig: true },
    { label: copy.return, value: copy.returnValue, isBig: true },
    { label: copy.paidWith, value: copy.paidWithValue, isBig: false },
    { label: copy.maxTerm, value: copy.maxTermValue, isBig: false }
  ];

  return (
    <>
      <PulsoHeader
        title={copy.title}
        step={pulsoMessages.common.stepOne}
        onBack={() => onNavigate?.('back')}
      />
      <div className="pl-body">
        <PulsoCard>
          {lines.map(line => (
            <div key={line.label} className="pl-row pl-row--tall">
              <PulsoText
                variant="body"
                tone="muted"
                className="pl-row__content"
              >
                {line.label}
              </PulsoText>
              <PulsoText variant={line.isBig ? 'subtitle' : 'label'}>
                {line.value}
              </PulsoText>
            </div>
          ))}
        </PulsoCard>
        <section
          className={cn('pl-accordion', isLegalOpen && 'pl-accordion--open')}
        >
          <button
            type="button"
            className="pl-accordion__trigger"
            aria-expanded={isLegalOpen}
            onClick={toggleLegal}
            data-pulso-hotspot="legal-toggle"
          >
            {copy.legalTitle}
            <PulsoIcon name="down" />
          </button>
          {isLegalOpen && (
            <p className="pl-accordion__panel">{copy.legalText}</p>
          )}
        </section>
        <label
          className="pl-check"
          data-pulso-hotspot="consent"
          data-pulso-on={isAccepted}
        >
          <input
            type="checkbox"
            checked={isAccepted}
            onChange={toggleAccepted}
          />
          <span>{copy.consent}</span>
        </label>
      </div>
      <div className="pl-footer">
        <PulsoButton
          hotspot="summary-continue"
          isDisabled={!isAccepted}
          onClick={() => onNavigate?.('verification')}
        >
          {copy.action}
        </PulsoButton>
        <p
          className={cn(
            'pl-footer__hint',
            isAccepted && 'pl-footer__hint--hidden'
          )}
        >
          {copy.why}
        </p>
      </div>
    </>
  );
}
