// Prototipo de la app de Qubo: tipos compartidos por sus pantallas
import type { pulsoMessages } from '../messages';

// Nombres de pantalla del tablero (título de cada paso del reproductor)
export type PulsoScreenTitleKey = keyof typeof pulsoMessages.screens;

// Estados del inicio: de ahí parte todo el recorrido
export type PulsoHomeState = 'ineligible' | 'offer' | 'active' | 'alert';

// Pantallas del recorrido navegable (el inicio cuenta como una sola)
export type PulsoScreenKey =
  | 'home'
  | 'offerDetail'
  | 'howItPays'
  | 'summary'
  | 'verification'
  | 'verificationError'
  | 'disbursement'
  | 'creditDetail'
  | 'adjustmentOptions'
  | 'adjustmentConfirmed'
  | 'paidOff'
  | 'onboarding'
  | 'charge'
  | 'sales'
  | 'notifications';

// A dónde lleva una acción: una pantalla o un paso atrás
export type PulsoNavigateTarget = PulsoScreenKey | 'back';

export type PulsoNavigate = (target: PulsoNavigateTarget) => void;

export type PulsoTabKey = 'home' | 'charge' | 'sales' | 'credit' | 'profile';

export type PulsoIconName =
  | 'home'
  | 'credit'
  | 'qr'
  | 'chart'
  | 'percent'
  | 'payment'
  | 'calendar'
  | 'shield'
  | 'chat'
  | 'bell'
  | 'user'
  | 'help'
  | 'alert'
  | 'pause'
  | 'check'
  | 'back'
  | 'down'
  | 'minus'
  | 'plus'
  | 'sun';

// Zonas tocables del prototipo: el reproductor las usa para mostrar qué parte
// de la pantalla lleva a la siguiente y para hacer el toque
export type PulsoHotspotKey =
  | 'offer-open'
  | 'ineligible-charge'
  | 'bell'
  | 'back'
  | 'tab-home'
  | 'tab-charge'
  | 'tab-sales'
  | 'tab-credit'
  | 'tab-profile'
  | 'amount-500'
  | 'amount-1000'
  | 'amount-2000'
  | 'amount-minus'
  | 'amount-plus'
  | 'offer-continue'
  | 'day-good'
  | 'day-bad'
  | 'how-continue'
  | 'legal-toggle'
  | 'consent'
  | 'summary-continue'
  | 'selfie'
  | 'verification-retry'
  | 'disbursement-home'
  | 'credit-card'
  | 'alert-action'
  | 'option-pause'
  | 'option-extend'
  | 'adjust-confirm'
  | 'confirmed-home'
  | 'paid-off-action'
  | 'paid-off-later'
  | 'onboarding-start'
  | 'charge-qr'
  | 'charge-breb';

export type PulsoAdjustmentKey = 'pause' | 'extend';

export type PulsoDayType = 'good' | 'bad';

export type PulsoChargeMedium = 'qr' | 'breB';

// Las tres pantallas que las demás reciben para poder navegar
export type PulsoScreenProps = {
  onNavigate?: PulsoNavigate;
};

// ---------- Reproductor ----------

export type PulsoPlayerMoment = 'offer' | 'badDay' | 'close';

export type PulsoPlayerEventKey = 'eligible' | 'salesDrop' | 'paidOff';

export type PulsoPlayerSpeed = 0.5 | 1 | 1.5;

// Un paso del guion: un toque del comercio o un hecho que cambia el inicio
export type PulsoPlayerStep = {
  id: string;
  moment: PulsoPlayerMoment;
  // Dónde está el recorrido cuando el paso empieza
  screen: PulsoScreenKey;
  homeState: PulsoHomeState;
  // Nombre de la pantalla en el tablero (para el título del paso)
  titleKey: PulsoScreenTitleKey;
  // Toque: la zona que se toca
  hotspot?: PulsoHotspotKey;
  // Zonas que deben estar marcadas antes del toque (al saltar a este paso)
  prep?: PulsoHotspotKey[];
  // Hecho: lleva el recorrido a otra pantalla sin que nadie toque
  event?: {
    key: PulsoPlayerEventKey;
    screen: PulsoScreenKey;
    homeState: PulsoHomeState;
  };
};

// Rectángulo en píxeles del celular (360 × 800), sin importar el zoom del tablero
export type PulsoPlayerRect = {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
};

export type PulsoPlayerZone = PulsoPlayerRect & { key: PulsoHotspotKey };

export type PulsoPlayerPoint = { x: number; y: number };
