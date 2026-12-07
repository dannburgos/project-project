import { notFound } from 'next/navigation';

import { PetrideScreenMotion } from '../molecules/petride-screen-motion';
import { PetrideDevice } from './petride-device';
import { findPetrideFlowScreen } from './petride-flow-screens';

// Pantallas sin dedo: la persona no toca nada en ellas
const SCREENS_WITHOUT_TOUCH = ['listUpdated', 'searching'];

type PetrideFlowScreenViewProps = {
  screenKey: string;
  hasStatusBar?: boolean;
  // Pausa antes de las microinteracciones (no hace falta en el carrusel)
  shouldWait?: boolean;
};

// Una sola pantalla de los flujos, sin marco, con sus microinteracciones
export function PetrideFlowScreenView({
  screenKey,
  hasStatusBar = true,
  shouldWait = true
}: PetrideFlowScreenViewProps) {
  const item = findPetrideFlowScreen(screenKey);
  if (!item) notFound();

  return (
    <PetrideScreenMotion
      screen={item.key}
      hasTouch={!SCREENS_WITHOUT_TOUCH.includes(item.key)}
      shouldWait={shouldWait}
    >
      <PetrideDevice
        navActive={item.navActive}
        isStatusLight={item.isStatusLight}
        hasStatusBar={hasStatusBar}
        isBare
      >
        {item.screen}
      </PetrideDevice>
    </PetrideScreenMotion>
  );
}
