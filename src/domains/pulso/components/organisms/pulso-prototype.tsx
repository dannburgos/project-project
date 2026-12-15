'use client';

import type { usePulsoFlow } from '../../hooks/use-pulso-flow';
import { PulsoDevice } from './pulso-device';
import {
  PULSO_SCREEN_TAB,
  PULSO_TAB_SCREEN,
  PulsoFlowScreen
} from './pulso-flow-screen';

type PulsoPrototypeProps = {
  flow: ReturnType<typeof usePulsoFlow>;
  isBare?: boolean;
  deviceRef?: React.Ref<HTMLDivElement>;
  overlay?: React.ReactNode;
};

// El recorrido navegable dentro del celular: parte del inicio, las acciones
// llevan a la pantalla que sigue y las pestañas cambian de sección. La clave
// reinicia la pantalla (sus controles) al entrar de nuevo
export function PulsoPrototype({
  flow,
  isBare = false,
  deviceRef,
  overlay
}: PulsoPrototypeProps) {
  const { screen, homeState, navigate } = flow;

  return (
    <PulsoDevice
      tab={PULSO_SCREEN_TAB[screen]}
      onSelectTab={tab => {
        const target = PULSO_TAB_SCREEN[tab];
        if (target) navigate(target);
      }}
      isBare={isBare}
      ref={deviceRef}
      overlay={overlay}
    >
      <PulsoFlowScreen
        key={`${screen}-${homeState}`}
        screen={screen}
        homeState={homeState}
        onNavigate={navigate}
      />
    </PulsoDevice>
  );
}
