import type {
  PulsoHomeState,
  PulsoNavigate,
  PulsoScreenKey,
  PulsoTabKey
} from '../../types/pulso.types';
import { PulsoAdjustmentConfirmedScreen } from './pulso-adjustment-confirmed-screen';
import { PulsoAdjustmentOptionsScreen } from './pulso-adjustment-options-screen';
import { PulsoChargeScreen } from './pulso-charge-screen';
import { PulsoCreditDetailScreen } from './pulso-credit-detail-screen';
import { PulsoDisbursementScreen } from './pulso-disbursement-screen';
import { PulsoHomeScreen } from './pulso-home-screen';
import { PulsoHowItPaysScreen } from './pulso-how-it-pays-screen';
import { PulsoNotificationsScreen } from './pulso-notifications-screen';
import { PulsoOfferDetailScreen } from './pulso-offer-detail-screen';
import { PulsoSalesScreen } from './pulso-sales-screen';
import { PulsoOnboardingScreen } from './pulso-onboarding-screen';
import { PulsoPaidOffScreen } from './pulso-paid-off-screen';
import { PulsoSummaryScreen } from './pulso-summary-screen';
import { PulsoVerificationErrorScreen } from './pulso-verification-error-screen';
import { PulsoVerificationScreen } from './pulso-verification-screen';

// Pestaña que se marca en cada pantalla del recorrido
export const PULSO_SCREEN_TAB: Partial<Record<PulsoScreenKey, PulsoTabKey>> = {
  home: 'home',
  charge: 'charge',
  sales: 'sales',
  creditDetail: 'credit'
};

// A qué pantalla lleva cada pestaña
// El perfil queda fuera del prototipo: no lleva a ninguna pantalla
export const PULSO_TAB_SCREEN: Partial<Record<PulsoTabKey, PulsoScreenKey>> = {
  home: 'home',
  charge: 'charge',
  sales: 'sales',
  credit: 'creditDetail'
};

type PulsoFlowScreenProps = {
  screen: PulsoScreenKey;
  homeState: PulsoHomeState;
  onNavigate: PulsoNavigate;
};

// La pantalla actual del recorrido navegable, conectada a la navegación
export function PulsoFlowScreen({
  screen,
  homeState,
  onNavigate
}: PulsoFlowScreenProps) {
  switch (screen) {
    case 'home':
      return (
        <PulsoHomeScreen
          state={homeState}
          isPushVisible={homeState === 'alert'}
          onNavigate={onNavigate}
        />
      );
    case 'offerDetail':
      return <PulsoOfferDetailScreen onNavigate={onNavigate} />;
    case 'howItPays':
      return <PulsoHowItPaysScreen onNavigate={onNavigate} />;
    case 'summary':
      return <PulsoSummaryScreen onNavigate={onNavigate} />;
    case 'verification':
      return <PulsoVerificationScreen onNavigate={onNavigate} />;
    case 'verificationError':
      return <PulsoVerificationErrorScreen onNavigate={onNavigate} />;
    case 'disbursement':
      return <PulsoDisbursementScreen onNavigate={onNavigate} />;
    case 'creditDetail':
      return <PulsoCreditDetailScreen />;
    case 'adjustmentOptions':
      return <PulsoAdjustmentOptionsScreen onNavigate={onNavigate} />;
    case 'adjustmentConfirmed':
      return <PulsoAdjustmentConfirmedScreen onNavigate={onNavigate} />;
    case 'paidOff':
      return <PulsoPaidOffScreen onNavigate={onNavigate} />;
    case 'onboarding':
      return <PulsoOnboardingScreen onNavigate={onNavigate} />;
    case 'charge':
      return <PulsoChargeScreen />;
    case 'sales':
      return <PulsoSalesScreen />;
    case 'notifications':
      return <PulsoNotificationsScreen onNavigate={onNavigate} />;
  }
}
