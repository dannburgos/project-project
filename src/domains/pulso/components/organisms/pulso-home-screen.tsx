'use client';

import type { PulsoHomeState, PulsoScreenProps } from '../../types/pulso.types';
import { PulsoHomeActive } from './pulso-home-active';
import { PulsoHomeAlert } from './pulso-home-alert';
import { PulsoHomeIneligible } from './pulso-home-ineligible';
import { PulsoHomeOffer } from './pulso-home-offer';

type PulsoHomeScreenProps = PulsoScreenProps & {
  state: PulsoHomeState;
  isPushVisible?: boolean;
};

// El inicio: una sola pantalla con cuatro estados, de donde parte el recorrido
export function PulsoHomeScreen({
  state,
  isPushVisible,
  onNavigate
}: PulsoHomeScreenProps) {
  switch (state) {
    case 'ineligible':
      return <PulsoHomeIneligible onNavigate={onNavigate} />;
    case 'offer':
      return <PulsoHomeOffer onNavigate={onNavigate} />;
    case 'active':
      return <PulsoHomeActive onNavigate={onNavigate} />;
    case 'alert':
      return (
        <PulsoHomeAlert isPushVisible={isPushVisible} onNavigate={onNavigate} />
      );
  }
}
