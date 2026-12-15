import { BatteryFull, Signal, Wifi } from 'lucide-react';

import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import type { PulsoTabKey } from '../../types/pulso.types';
import { PulsoTabBar } from '../molecules/pulso-tab-bar';

type PulsoDeviceProps = {
  tab?: PulsoTabKey;
  onSelectTab?: (tab: PulsoTabKey) => void;
  // Sin marco: solo la pantalla, para mostrarla dentro de otro celular
  isBare?: boolean;
  // Capa sobre la pantalla: el cursor y las zonas del reproductor
  overlay?: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
};

// Celular de 360 × 800 con su isla, la barra de estado y, en las pantallas
// principales, la barra de pestañas
export function PulsoDevice({
  tab,
  onSelectTab,
  isBare = false,
  overlay,
  ref,
  children
}: PulsoDeviceProps) {
  return (
    <div ref={ref} className={cn('pl-device', isBare && 'pl-device--bare')}>
      <div className="pl-device__status" aria-hidden="true">
        <span>{pulsoMessages.device.time}</span>
        <span className="pl-device__island" />
        <span className="pl-device__icons">
          <Signal />
          <Wifi />
          <BatteryFull />
        </span>
      </div>
      {children}
      {tab && <PulsoTabBar active={tab} onSelect={onSelectTab} />}
      <div className="pl-device__home" aria-hidden="true" />
      {overlay}
    </div>
  );
}
