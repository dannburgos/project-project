import type { PulsoPlayerStep } from './types/pulso.types';

// Guion del reproductor: el recorrido completo de un comercio, un toque o un
// hecho por paso. Cada toque es una zona real de la pantalla (data-pulso-hotspot)
// y el reproductor la toca de verdad, así que lo que se ve es lo que hace el
// prototipo.
export const PULSO_PLAYER_STEPS: PulsoPlayerStep[] = [
  // ---------- Momento 1 · La oferta ----------
  {
    id: 'eligible',
    moment: 'offer',
    screen: 'home',
    homeState: 'ineligible',
    titleKey: 'ineligible',
    event: { key: 'eligible', screen: 'home', homeState: 'offer' }
  },
  {
    id: 'open-offer',
    moment: 'offer',
    screen: 'home',
    homeState: 'offer',
    titleKey: 'homeOffer',
    hotspot: 'offer-open'
  },
  {
    id: 'pick-amount',
    moment: 'offer',
    screen: 'offerDetail',
    homeState: 'offer',
    titleKey: 'offerDetail',
    hotspot: 'amount-1000'
  },
  {
    id: 'see-how-it-pays',
    moment: 'offer',
    screen: 'offerDetail',
    homeState: 'offer',
    titleKey: 'offerDetail',
    hotspot: 'offer-continue'
  },
  {
    id: 'bad-day',
    moment: 'offer',
    screen: 'howItPays',
    homeState: 'offer',
    titleKey: 'howItPays',
    hotspot: 'day-bad'
  },
  {
    id: 'continue-how',
    moment: 'offer',
    screen: 'howItPays',
    homeState: 'offer',
    titleKey: 'howItPays',
    hotspot: 'how-continue'
  },
  {
    id: 'open-legal',
    moment: 'offer',
    screen: 'summary',
    homeState: 'offer',
    titleKey: 'summary',
    hotspot: 'legal-toggle'
  },
  {
    id: 'accept',
    moment: 'offer',
    screen: 'summary',
    homeState: 'offer',
    titleKey: 'summary',
    hotspot: 'consent'
  },
  {
    id: 'continue-summary',
    moment: 'offer',
    screen: 'summary',
    homeState: 'offer',
    titleKey: 'summary',
    hotspot: 'summary-continue',
    prep: ['consent']
  },
  {
    id: 'take-selfie',
    moment: 'offer',
    screen: 'verification',
    homeState: 'offer',
    titleKey: 'verification',
    hotspot: 'selfie'
  },
  {
    id: 'go-home',
    moment: 'offer',
    screen: 'disbursement',
    homeState: 'offer',
    titleKey: 'disbursement',
    hotspot: 'disbursement-home'
  },
  {
    id: 'open-sales',
    moment: 'offer',
    screen: 'home',
    homeState: 'active',
    titleKey: 'homeActive',
    hotspot: 'tab-sales'
  },
  {
    id: 'sales-home',
    moment: 'offer',
    screen: 'sales',
    homeState: 'active',
    titleKey: 'sales',
    hotspot: 'tab-home'
  },
  // ---------- Momento 2 · El día malo ----------
  {
    id: 'open-credit',
    moment: 'badDay',
    screen: 'home',
    homeState: 'active',
    titleKey: 'homeActive',
    hotspot: 'credit-card'
  },
  {
    id: 'back-home',
    moment: 'badDay',
    screen: 'creditDetail',
    homeState: 'active',
    titleKey: 'creditDetail',
    hotspot: 'tab-home'
  },
  {
    id: 'sales-drop',
    moment: 'badDay',
    screen: 'home',
    homeState: 'active',
    titleKey: 'homeActive',
    event: { key: 'salesDrop', screen: 'home', homeState: 'alert' }
  },
  {
    id: 'open-adjust',
    moment: 'badDay',
    screen: 'home',
    homeState: 'alert',
    titleKey: 'homeAlert',
    hotspot: 'alert-action'
  },
  {
    id: 'pick-extend',
    moment: 'badDay',
    screen: 'adjustmentOptions',
    homeState: 'alert',
    titleKey: 'adjustmentOptions',
    hotspot: 'option-extend'
  },
  {
    id: 'confirm-adjust',
    moment: 'badDay',
    screen: 'adjustmentOptions',
    homeState: 'alert',
    titleKey: 'adjustmentOptions',
    hotspot: 'adjust-confirm',
    prep: ['option-extend']
  },
  {
    id: 'adjust-home',
    moment: 'badDay',
    screen: 'adjustmentConfirmed',
    homeState: 'alert',
    titleKey: 'adjustmentConfirmed',
    hotspot: 'confirmed-home'
  },
  // ---------- Cierre del ciclo ----------
  {
    id: 'paid-off',
    moment: 'close',
    screen: 'home',
    homeState: 'active',
    titleKey: 'homeActive',
    event: { key: 'paidOff', screen: 'paidOff', homeState: 'active' }
  },
  {
    id: 'new-offer',
    moment: 'close',
    screen: 'paidOff',
    homeState: 'active',
    titleKey: 'paidOff',
    hotspot: 'paid-off-action'
  }
];

// Pasos a los que salta el selector de estado del inicio
export const PULSO_PLAYER_HOME_STEP = {
  ineligible: 'eligible',
  offer: 'open-offer',
  active: 'open-credit',
  alert: 'open-adjust'
} as const;

// Tiempos de un paso a velocidad 1× (en milisegundos)
export const PULSO_PLAYER_TIMING = {
  // La pantalla se muestra y sus animaciones de entrada terminan
  settle: 750,
  // El cursor viaja hasta la zona
  travel: 950,
  // La zona queda resaltada antes del toque
  hold: 420,
  // El dedo se hunde
  press: 170,
  // Un hecho (pasa el tiempo) se deja leer antes de cambiar el inicio
  event: 2600
} as const;

// Lo que dura un paso entero: sirve para llenar su segmento en la línea de tiempo
export function getPulsoPlayerStepDuration(step: PulsoPlayerStep): number {
  const timing = PULSO_PLAYER_TIMING;
  if (step.event) return timing.event;
  return timing.settle + timing.travel + timing.hold + timing.press;
}
