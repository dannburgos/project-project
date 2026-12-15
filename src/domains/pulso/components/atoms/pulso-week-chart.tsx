import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';

type PulsoWeekChartProps = {
  bars: readonly number[];
  // Con la caída, el último día se pinta ámbar
  isFalling?: boolean;
};

// Ventas de la semana: siete barras, la última resaltada
export function PulsoWeekChart({
  bars,
  isFalling = false
}: PulsoWeekChartProps) {
  const lastIndex = bars.length - 1;

  return (
    <div className="pl-chart">
      <div className="pl-chart__bars" aria-hidden="true">
        {bars.map((height, index) => (
          <span
            key={index}
            className={cn(
              'pl-chart__bar',
              index === lastIndex && 'pl-chart__bar--now',
              index === lastIndex && isFalling && 'pl-chart__bar--alert'
            )}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="pl-chart__days" aria-hidden="true">
        {pulsoMessages.home.weekDays.map((day, index) => (
          <span key={index}>{day}</span>
        ))}
      </div>
    </div>
  );
}
