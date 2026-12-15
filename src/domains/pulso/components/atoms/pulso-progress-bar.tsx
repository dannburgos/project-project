import { cn } from '@/lib/utils';

type PulsoProgressBarProps = {
  percent: number;
  label: string;
  isThin?: boolean;
};

// Barra de avance del crédito: crece con cada venta que abona
export function PulsoProgressBar({
  percent,
  label,
  isThin = false
}: PulsoProgressBarProps) {
  return (
    <div
      className={cn('pl-bar', isThin && 'pl-bar--thin')}
      role="img"
      aria-label={label}
    >
      <i className="pl-bar__fill" style={{ width: `${percent}%` }} />
    </div>
  );
}
