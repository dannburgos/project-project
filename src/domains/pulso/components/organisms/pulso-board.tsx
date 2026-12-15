'use client';

import { useState } from 'react';

import { cn } from '@/lib/utils';

import { pulsoMessages } from '../../messages';
import { PulsoBoardFrame } from '../molecules/pulso-board-frame';
import { PULSO_BOARD_GROUPS } from './pulso-flow-screens';
import { PulsoPlayer } from './pulso-player';

const DEFAULT_ZOOM = 0.75;

// Tablero de revisión del prototipo de Pulso: primero el recorrido navegable
// con su selector de estado y después las 18 pantallas, en orden de flujo y
// una al lado de la otra
export function PulsoBoard() {
  const copy = pulsoMessages.board;
  const [zoom, setZoom] = useState<number>(DEFAULT_ZOOM);

  const jumpTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      inline: 'start',
      block: 'nearest'
    });

  const targets = [
    { id: 'journey', label: copy.jump.journey },
    { id: 'momentOne', label: copy.jump.momentOne },
    { id: 'momentTwo', label: copy.jump.momentTwo },
    { id: 'support', label: copy.jump.support }
  ];

  return (
    <main className="pl-board">
      <header className="pl-board__head">
        <div>
          <span className="pl-board__eyebrow">{copy.eyebrow}</span>
          <h1 className="pl-board__title">{copy.title}</h1>
          <p className="pl-board__hint">{copy.hint}</p>
        </div>
        <div className="pl-board__controls">
          <div
            className="pl-board__group-buttons"
            role="group"
            aria-label={copy.jump.label}
          >
            {targets.map(target => (
              <button
                key={target.id}
                type="button"
                onClick={() => jumpTo(target.id)}
              >
                {target.label}
              </button>
            ))}
          </div>
          <div
            className="pl-board__group-buttons"
            role="group"
            aria-label={copy.zoom.label}
          >
            {copy.zoom.options.map(option => (
              <button
                key={option.value}
                type="button"
                aria-pressed={option.value === zoom}
                onClick={() => setZoom(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="pl-board__scroll">
        <div className="pl-board__track" style={{ zoom }}>
          <section id="journey" className="pl-board__group">
            <div className="pl-board__group-head">
              <h2 className="pl-board__group-title">{copy.groups.journey}</h2>
              <p className="pl-board__group-note">{copy.groupNotes.journey}</p>
            </div>
            <PulsoPlayer />
          </section>
          {PULSO_BOARD_GROUPS.map(group => (
            <section
              key={group.key}
              id={group.key}
              className={cn('pl-board__group')}
            >
              <div className="pl-board__group-head">
                <h2 className="pl-board__group-title">
                  {copy.groups[group.key]}
                </h2>
                <p className="pl-board__group-note">
                  {copy.groupNotes[group.key]}
                </p>
              </div>
              <ol className="pl-board__frames">
                {group.screens.map(item => (
                  <PulsoBoardFrame
                    key={item.key}
                    screenKey={item.key}
                    step={item.step}
                    level={item.level}
                    tab={item.tab}
                    isDesktop={item.isDesktop}
                  >
                    {item.screen}
                  </PulsoBoardFrame>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
