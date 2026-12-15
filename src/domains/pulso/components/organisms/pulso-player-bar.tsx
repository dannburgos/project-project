import {
  BoxSelect,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward
} from 'lucide-react';

import { cn } from '@/lib/utils';

import type { usePulsoPlayer } from '../../hooks/use-pulso-player';
import { pulsoMessages } from '../../messages';
import { PulsoPlayerTimeline } from '../molecules/pulso-player-timeline';

type PulsoPlayerBarProps = {
  player: ReturnType<typeof usePulsoPlayer>;
};

// La barra de reproducción: transporte a la izquierda, la línea de tiempo del
// recorrido en el centro y, a la derecha, el paso, la velocidad y las zonas
export function PulsoPlayerBar({ player }: PulsoPlayerBarProps) {
  const copy = pulsoMessages.player;
  const {
    steps,
    stepIndex,
    isPlaying,
    isEnded,
    speed,
    runId,
    areZonesVisible
  } = player;

  return (
    <div className="pl-bar-player">
      <div className="pl-transport">
        <button
          type="button"
          className="pl-transport__button"
          aria-label={copy.controls.restart}
          title={copy.controls.restart}
          onClick={player.restart}
        >
          <RotateCcw aria-hidden="true" />
        </button>
        <button
          type="button"
          className="pl-transport__button"
          aria-label={copy.controls.previous}
          title={copy.controls.previous}
          disabled={stepIndex === 0 && !isEnded}
          onClick={player.previous}
        >
          <SkipBack aria-hidden="true" />
        </button>
        <button
          type="button"
          className="pl-transport__play"
          aria-label={isPlaying ? copy.controls.pause : copy.controls.play}
          title={isPlaying ? copy.controls.pause : copy.controls.play}
          onClick={player.togglePlaying}
        >
          {isPlaying ? (
            <Pause aria-hidden="true" />
          ) : (
            <Play aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className="pl-transport__button"
          aria-label={copy.controls.next}
          title={copy.controls.next}
          disabled={stepIndex === steps.length - 1}
          onClick={player.next}
        >
          <SkipForward aria-hidden="true" />
        </button>
      </div>
      <PulsoPlayerTimeline
        steps={steps}
        index={stepIndex}
        isPlaying={isPlaying}
        isEnded={isEnded}
        speed={speed}
        runId={runId}
        onSelect={player.jumpTo}
      />
      <div className="pl-bar-player__side">
        <div className="pl-speed" role="group" aria-label={copy.controls.speed}>
          {copy.speeds.map(option => (
            <button
              key={option.value}
              type="button"
              aria-pressed={option.value === speed}
              onClick={() => player.setSpeed(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={cn(
            'pl-zones-toggle',
            areZonesVisible && 'pl-zones-toggle--on'
          )}
          aria-pressed={areZonesVisible}
          onClick={player.toggleZones}
        >
          <BoxSelect aria-hidden="true" />
          {copy.controls.zones}
        </button>
      </div>
    </div>
  );
}
