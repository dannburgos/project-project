import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import { getPulsoPlayerStepDuration } from '../../pulso-player-script';
import type {
  PulsoPlayerMoment,
  PulsoPlayerSpeed,
  PulsoPlayerStep
} from '../../types/pulso.types';

type PulsoPlayerTimelineProps = {
  steps: PulsoPlayerStep[];
  index: number;
  isPlaying: boolean;
  isEnded: boolean;
  speed: PulsoPlayerSpeed;
  runId: number;
  onSelect: (index: number) => void;
};

const MOMENTS: PulsoPlayerMoment[] = ['offer', 'badDay', 'close'];

// Línea de tiempo: un segmento por paso, agrupados por momento. Los pasos que
// ya pasaron se llenan, el actual se llena al ritmo de la reproducción y
// tocar uno salta ahí
export function PulsoPlayerTimeline({
  steps,
  index,
  isPlaying,
  isEnded,
  speed,
  runId,
  onSelect
}: PulsoPlayerTimelineProps) {
  const copy = pulsoMessages.player;

  return (
    <div
      className="pl-timeline"
      role="group"
      aria-label={copy.controls.timeline}
    >
      <div className="pl-timeline__moments">
        {MOMENTS.map(moment => (
          <span
            key={moment}
            className="pl-timeline__moment"
            style={{
              flex: steps.filter(step => step.moment === moment).length
            }}
          >
            {copy.moments[moment]}
          </span>
        ))}
      </div>
      <ol className="pl-timeline__track">
        {steps.map((step, position) => {
          const isDone = isEnded || position < index;
          const isCurrent = !isEnded && position === index;
          const label = step.hotspot
            ? copy.hotspots[step.hotspot].label
            : copy.events[step.event?.key ?? 'eligible'].title;

          return (
            <li
              key={step.id}
              className={cn(
                'pl-timeline__item',
                step.moment !== steps[position - 1]?.moment &&
                  position > 0 &&
                  'pl-timeline__item--gap'
              )}
            >
              <button
                type="button"
                className={cn(
                  'pl-timeline__segment',
                  isDone && 'pl-timeline__segment--done',
                  isCurrent && 'pl-timeline__segment--current',
                  step.event && 'pl-timeline__segment--event'
                )}
                aria-label={`${position + 1}. ${label}`}
                aria-current={isCurrent ? 'step' : undefined}
                title={`${position + 1}. ${label}`}
                onClick={() => onSelect(position)}
              >
                <i
                  key={isCurrent ? `${runId}-${isPlaying}` : 'static'}
                  className={cn(
                    'pl-timeline__fill',
                    isCurrent && isPlaying && 'pl-timeline__fill--running'
                  )}
                  style={
                    isCurrent && isPlaying
                      ? {
                          animationDuration: `${getPulsoPlayerStepDuration(step) / speed}ms`
                        }
                      : undefined
                  }
                />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
