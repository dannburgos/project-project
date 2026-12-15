'use client';

import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import type {
  PulsoHotspotKey,
  PulsoIconName,
  PulsoTabKey
} from '../../types/pulso.types';
import { PulsoIcon } from '../atoms/pulso-icon';

const TABS: { key: PulsoTabKey; icon: PulsoIconName }[] = [
  { key: 'home', icon: 'home' },
  { key: 'charge', icon: 'qr' },
  { key: 'sales', icon: 'chart' },
  { key: 'credit', icon: 'credit' },
  { key: 'profile', icon: 'user' }
];

type PulsoTabBarProps = {
  active: PulsoTabKey;
  onSelect?: (tab: PulsoTabKey) => void;
};

// Cinco pestañas: Inicio, Cobrar, Ventas, Pulso y Perfil
export function PulsoTabBar({ active, onSelect }: PulsoTabBarProps) {
  return (
    <nav className="pl-tabs" aria-label={pulsoMessages.tabs.label}>
      {TABS.map(({ key, icon }) => {
        const isActive = key === active;
        return (
          <button
            key={key}
            type="button"
            className={cn('pl-tabs__tab', isActive && 'pl-tabs__tab--on')}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelect?.(key)}
            data-pulso-hotspot={`tab-${key}` satisfies PulsoHotspotKey}
          >
            <PulsoIcon name={icon} />
            {pulsoMessages.tabs[key]}
          </button>
        );
      })}
    </nav>
  );
}
