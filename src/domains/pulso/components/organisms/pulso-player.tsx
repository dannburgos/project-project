'use client';

import { useRef } from 'react';

import { usePulsoFlow } from '../../hooks/use-pulso-flow';
import { usePulsoPlayer } from '../../hooks/use-pulso-player';
import { pulsoMessages } from '../../messages';
import { PULSO_PLAYER_HOME_STEP } from '../../pulso-player-script';
import type { PulsoHomeState } from '../../types/pulso.types';
import { PulsoPlayerOverlay } from '../molecules/pulso-player-overlay';
import { PulsoPlayerStepCard } from '../molecules/pulso-player-step-card';
import { PulsoStateSelector } from '../molecules/pulso-state-selector';
import { PulsoPlayerBar } from './pulso-player-bar';
import { PulsoPrototype } from './pulso-prototype';

// El reproductor: el prototipo en movimiento con una barra de reproducción
// abajo. Un cursor recorre el flujo completo, resalta la zona que se toca en
// cada pantalla y la presiona, para entender qué parte lleva a la siguiente
export function PulsoPlayer() {
  const copy = pulsoMessages.player;
  const flow = usePulsoFlow('ineligible');
  const deviceRef = useRef<HTMLDivElement>(null);
  const player = usePulsoPlayer({ flow, deviceRef });
  const { step, stepIndex, steps } = player;

  const jumpToHomeState = (state: PulsoHomeState) => {
    const id = PULSO_PLAYER_HOME_STEP[state];
    player.jumpTo(steps.findIndex(item => item.id === id));
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === 'ArrowRight') player.next();
    if (event.key === 'ArrowLeft') player.previous();
  };

  return (
    <section
      className="pl-player"
      aria-label={copy.controls.group}
      style={{ '--pl-speed': player.speed } as React.CSSProperties}
      onKeyDown={handleKeyDown}
    >
      <div className="pl-player__stage">
        <div className="pl-player__phone">
          <PulsoPrototype
            flow={flow}
            deviceRef={deviceRef}
            overlay={
              <PulsoPlayerOverlay
                aim={player.aim}
                aimKey={step.hotspot}
                pointer={player.pointer}
                isPointerVisible={player.hasPlayed && !player.isEnded}
                isPressing={player.isPressing}
                isPlaying={player.isPlaying}
                tapCount={player.tapCount}
                zones={player.zones}
                areZonesVisible={player.areZonesVisible}
              />
            }
          />
        </div>
        <aside className="pl-player__info">
          <header>
            <span className="pl-player__eyebrow">{copy.eyebrow}</span>
            <h3 className="pl-player__title">{copy.title}</h3>
            <p className="pl-player__intro">{copy.intro}</p>
          </header>
          <PulsoPlayerStepCard
            step={step}
            index={stepIndex}
            total={steps.length}
            isEnded={player.isEnded}
            isPlaying={player.isPlaying}
            upcoming={steps.slice(stepIndex + 1, stepIndex + 3)}
          />
          <div className="pl-player__state">
            <p>{copy.stateLabel}</p>
            <PulsoStateSelector
              value={flow.homeState}
              onChange={jumpToHomeState}
            />
          </div>
        </aside>
      </div>
      <PulsoPlayerBar player={player} />
    </section>
  );
}
