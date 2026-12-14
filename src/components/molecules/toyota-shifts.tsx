import { useState } from 'react';

import type { ToyotaShiftSet } from '@/content/toyota-story.types';

type ToyotaShiftsProps = {
  shifts: ToyotaShiftSet;
};

type ShiftSide = 'before' | 'after';

// Lo que cambia frente a la experiencia tradicional, como un cuadro
// comparativo: el tema, cómo es hoy y cómo será con la propuesta, cada uno en
// su columna. En celular las dos opciones son un interruptor y cada tema
// muestra solo la elegida. Cada fila llega una tras otra con el scroll.
export function ToyotaShifts({ shifts }: ToyotaShiftsProps) {
  const [view, setView] = useState<ShiftSide>('after');
  const options = [
    { side: 'before', label: shifts.beforeLabel },
    { side: 'after', label: shifts.afterLabel }
  ] as const;

  return (
    <figure className="ty-shifts" data-view={view}>
      <div className="ty-shifts__switch">
        {options.map(option => (
          <button
            key={option.side}
            type="button"
            className="ty-shifts__option"
            data-side={option.side}
            aria-pressed={view === option.side}
            onClick={() => setView(option.side)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <figcaption className="ty-shifts__head" aria-hidden="true">
        <span className="ty-shifts__head-before">{shifts.beforeLabel}</span>
        <span className="ty-shifts__head-after">{shifts.afterLabel}</span>
      </figcaption>
      <ol className="ty-shifts__list" data-ty-group>
        {shifts.items.map(item => (
          <li key={item.topic} className="ty-shifts__item" data-ty-item>
            <span className="ty-shifts__topic">{item.topic}</span>
            <span className="ty-shifts__before">
              <span className="sr-only">{shifts.beforeLabel}: </span>
              {item.before}
            </span>
            <span className="ty-shifts__after">
              <span className="sr-only">{shifts.afterLabel}: </span>
              {item.after}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
