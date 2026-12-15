'use client';

import { useState } from 'react';

import type {
  PulsoHomeState,
  PulsoNavigateTarget,
  PulsoScreenKey
} from '../types/pulso.types';

// Al volver al inicio desde estas pantallas, el inicio cambia de estado solo:
// el desembolso deja el crédito activo, el ajuste lo deja al día y, al pagarlo
// todo, el comercio vuelve a ver una oferta
const HOME_STATE_AFTER: Partial<Record<PulsoScreenKey, PulsoHomeState>> = {
  disbursement: 'active',
  adjustmentConfirmed: 'active',
  paidOff: 'offer'
};

type PulsoFlowState = {
  screen: PulsoScreenKey;
  homeState: PulsoHomeState;
  history: PulsoScreenKey[];
};

// Recorrido navegable del prototipo: parte del inicio y vuelve a él. Recuerda
// por dónde se pasó para que «volver» regrese a la pantalla anterior
export function usePulsoFlow(initialHomeState: PulsoHomeState = 'offer') {
  const [flow, setFlow] = useState<PulsoFlowState>({
    screen: 'home',
    homeState: initialHomeState,
    history: []
  });

  const navigate = (target: PulsoNavigateTarget) => {
    setFlow(current => {
      if (target === 'back') {
        const previous = current.history[current.history.length - 1];
        if (previous === undefined) return current;
        return {
          ...current,
          screen: previous,
          history: current.history.slice(0, -1)
        };
      }

      const nextHomeState =
        target === 'home'
          ? (HOME_STATE_AFTER[current.screen] ?? current.homeState)
          : current.homeState;

      // El inicio es la raíz: al llegar a él se borra el camino recorrido
      return {
        screen: target,
        homeState: nextHomeState,
        history: target === 'home' ? [] : [...current.history, current.screen]
      };
    });
  };

  // El selector del tablero salta a cualquier estado del inicio
  const jumpToHome = (homeState: PulsoHomeState) =>
    setFlow({ screen: 'home', homeState, history: [] });

  // El reproductor coloca el recorrido en cualquier pantalla y estado
  const goTo = (screen: PulsoScreenKey, homeState: PulsoHomeState) =>
    setFlow({ screen, homeState, history: [] });

  return { ...flow, navigate, jumpToHome, goTo };
}
