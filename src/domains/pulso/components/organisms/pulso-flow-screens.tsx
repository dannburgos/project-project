import type { pulsoMessages } from '../../messages';
import type { PulsoTabKey } from '../../types/pulso.types';
import { PulsoAdjustmentConfirmedScreen } from './pulso-adjustment-confirmed-screen';
import { PulsoAdjustmentOptionsScreen } from './pulso-adjustment-options-screen';
import { PulsoChargeScreen } from './pulso-charge-screen';
import { PulsoCreditDetailScreen } from './pulso-credit-detail-screen';
import { PulsoDashboardScreen } from './pulso-dashboard-screen';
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

export type PulsoBoardScreenKey = keyof typeof pulsoMessages.screens;
export type PulsoBoardGroupKey = 'momentOne' | 'momentTwo' | 'support';
export type PulsoBoardLevel = 'a' | 'b' | 'state' | 'support';

export type PulsoBoardScreen = {
  key: PulsoBoardScreenKey;
  // Número en el tablero: "02", "E1" para un estado, "A1" para el apoyo
  step: string;
  level: PulsoBoardLevel;
  tab?: PulsoTabKey;
  // La vista interna de Qubo es de escritorio, no un celular
  isDesktop?: boolean;
  screen: React.ReactNode;
};

export type PulsoBoardGroup = {
  key: PulsoBoardGroupKey;
  screens: PulsoBoardScreen[];
};

// Las 19 pantallas, en orden de flujo. El inicio aparece con sus cuatro
// estados (E1, 01, 07 y 09) en el lugar del recorrido donde ocurren
export const PULSO_BOARD_GROUPS: PulsoBoardGroup[] = [
  {
    key: 'momentOne',
    screens: [
      {
        key: 'ineligible',
        step: 'E1',
        level: 'state',
        tab: 'home',
        screen: <PulsoHomeScreen state="ineligible" />
      },
      {
        key: 'homeOffer',
        step: '01',
        level: 'b',
        tab: 'home',
        screen: <PulsoHomeScreen state="offer" />
      },
      {
        key: 'offerDetail',
        step: '02',
        level: 'a',
        screen: <PulsoOfferDetailScreen />
      },
      {
        key: 'howItPays',
        step: '03',
        level: 'a',
        screen: <PulsoHowItPaysScreen />
      },
      {
        key: 'summary',
        step: '04',
        level: 'b',
        screen: <PulsoSummaryScreen />
      },
      {
        key: 'verification',
        step: '05',
        level: 'b',
        screen: <PulsoVerificationScreen />
      },
      {
        key: 'verificationError',
        step: 'E2',
        level: 'state',
        screen: <PulsoVerificationErrorScreen />
      },
      {
        key: 'disbursement',
        step: '06',
        level: 'b',
        screen: <PulsoDisbursementScreen />
      }
    ]
  },
  {
    key: 'momentTwo',
    screens: [
      {
        key: 'homeActive',
        step: '07',
        level: 'a',
        tab: 'home',
        screen: <PulsoHomeScreen state="active" />
      },
      {
        key: 'creditDetail',
        step: '08',
        level: 'b',
        tab: 'credit',
        screen: <PulsoCreditDetailScreen />
      },
      {
        key: 'homeAlert',
        step: '09',
        level: 'b',
        tab: 'home',
        screen: <PulsoHomeScreen state="alert" isPushVisible />
      },
      {
        key: 'adjustmentOptions',
        step: '10',
        level: 'a',
        screen: <PulsoAdjustmentOptionsScreen />
      },
      {
        key: 'adjustmentConfirmed',
        step: '11',
        level: 'b',
        screen: <PulsoAdjustmentConfirmedScreen />
      },
      {
        key: 'paidOff',
        step: '12',
        level: 'b',
        screen: <PulsoPaidOffScreen />
      }
    ]
  },
  {
    key: 'support',
    screens: [
      {
        key: 'onboarding',
        step: 'A1',
        level: 'support',
        screen: <PulsoOnboardingScreen />
      },
      {
        key: 'charge',
        step: 'A2',
        level: 'support',
        tab: 'charge',
        screen: <PulsoChargeScreen />
      },
      {
        key: 'sales',
        step: 'A3',
        level: 'support',
        tab: 'sales',
        screen: <PulsoSalesScreen />
      },
      {
        key: 'notifications',
        step: 'A4',
        level: 'support',
        screen: <PulsoNotificationsScreen />
      },
      {
        key: 'dashboard',
        step: 'D1',
        level: 'support',
        isDesktop: true,
        screen: <PulsoDashboardScreen />
      }
    ]
  }
];

export const PULSO_ALL_SCREENS: PulsoBoardScreen[] = PULSO_BOARD_GROUPS.flatMap(
  group => group.screens
);

export function findPulsoBoardScreen(
  key: string
): PulsoBoardScreen | undefined {
  return PULSO_ALL_SCREENS.find(item => item.key === key);
}
