import { MousePointerClick, Timer } from 'lucide-react';

import { fillTemplate } from '@/lib/case-story/fill-template.util';

import { pulsoMessages } from '../../messages';
import type { PulsoPlayerStep } from '../../types/pulso.types';

type PulsoPlayerStepCardProps = {
  step: PulsoPlayerStep;
  index: number;
  total: number;
  isEnded: boolean;
  isPlaying: boolean;
  // Los dos pasos que siguen
  upcoming: PulsoPlayerStep[];
};

// Qué está pasando ahora: la pantalla, lo que se toca y a dónde lleva
export function PulsoPlayerStepCard({
  step,
  index,
  total,
  isEnded,
  isPlaying,
  upcoming
}: PulsoPlayerStepCardProps) {
  const copy = pulsoMessages.player;
  const event = step.event ? copy.events[step.event.key] : null;
  const hotspot = step.hotspot ? copy.hotspots[step.hotspot] : null;

  if (isEnded) {
    return (
      <div key="end" className="pl-step">
        <p className="pl-step__eyebrow">{copy.endTitle}</p>
        <p className="pl-step__effect">{copy.endText}</p>
      </div>
    );
  }

  return (
    <div key={step.id} className="pl-step">
      <p className="pl-step__eyebrow">
        <b>{String(index + 1).padStart(2, '0')}</b>
        {fillTemplate(copy.stepOf, { current: index + 1, total })}
        <span className="pl-step__moment">{copy.moments[step.moment]}</span>
      </p>
      <h3 className="pl-step__screen">
        {pulsoMessages.screens[step.titleKey].title}
      </h3>
      {hotspot && (
        <div className="pl-step__action">
          <span className="pl-step__icon">
            <MousePointerClick aria-hidden="true" />
          </span>
          <div>
            <p className="pl-step__label">{copy.tapLabel}</p>
            <p className="pl-step__target">«{hotspot.label}»</p>
          </div>
        </div>
      )}
      {event && (
        <div className="pl-step__action pl-step__action--event">
          <span className="pl-step__icon">
            <Timer aria-hidden="true" />
          </span>
          <div>
            <p className="pl-step__label">{copy.eventLabel}</p>
            <p className="pl-step__target">{event.title}</p>
          </div>
        </div>
      )}
      <p className="pl-step__effect">
        {hotspot ? hotspot.effect : event?.text}
      </p>
      {!isPlaying && hotspot && (
        <p className="pl-step__hint">{copy.pausedHint}</p>
      )}
      {upcoming.length > 0 && (
        <div className="pl-step__next">
          <p className="pl-step__label">{copy.nextLabel}</p>
          <ol>
            {upcoming.map(item => (
              <li key={item.id}>
                <span>
                  {item.hotspot
                    ? copy.hotspots[item.hotspot].label
                    : copy.events[item.event?.key ?? 'eligible'].title}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
