import { cn } from '@/lib/utils';

import type { PulsoIconName } from '../../types/pulso.types';

// Íconos propios de la app: trazo de 2 px sobre una cuadrícula de 24
const ICON_PATHS: Record<PulsoIconName, string> = {
  home: 'M4 9l1.5-4.5h13L20 9M4 9v11h16V9M4 9a2.67 2.67 0 005.33 0 2.67 2.67 0 005.34 0A2.67 2.67 0 0020 9M10 20v-5h4v5',
  credit:
    'M3 7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2zM3 10h18M7 15h4',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2M14 18h2v2M18 18h2v2',
  chart: 'M4 19V5M4 19h16M8 15l3-4 3 2 5-6',
  percent:
    'M19 5L5 19M7.5 9a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM16.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  payment: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 8v8M8 12h8',
  calendar: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
  shield: 'M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6zM9 12l2 2 4-4',
  chat: 'M4 5h16v11H9l-5 4z',
  bell: 'M6 16v-5a6 6 0 0112 0v5l1.5 2h-15zM10 21h4',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.5-6 8-6s8 2 8 6',
  help: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01',
  alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  pause: 'M8 5v14M16 5v14',
  check: 'M5 12.5l4.5 4.5L19 7',
  back: 'M15 5l-7 7 7 7',
  down: 'M5 9l7 7 7-7',
  minus: 'M5 12h14',
  plus: 'M12 5v14M5 12h14',
  sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4'
};

type PulsoIconProps = {
  name: PulsoIconName;
  className?: string;
};

export function PulsoIcon({ name, className }: PulsoIconProps) {
  return (
    <svg
      className={cn('pl-icon', className)}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
