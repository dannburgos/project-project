'use client';

import type { QuboSystemComponents } from '@/content/qubo-story.types';
import { usePetDsPress } from '@/hooks/use-pet-ds-press';
import { cn } from '@/lib/utils';

type QuboDsButtonsProps = {
  buttons: QuboSystemComponents['buttons'];
};

// Botones: variantes por estados. Los de la columna "Normal" se pueden tocar:
// se hunden, cargan un momento y vuelven.
export function QuboDsButtons({ buttons }: QuboDsButtonsProps) {
  const { loadingId, handlePress } = usePetDsPress();

  return (
    <div className="qb-ds-matrix">
      <span className="qb-ds-matrix__corner" aria-hidden="true" />
      {buttons.states.map(state => (
        <span key={state.id} className="qb-ds-matrix__head">
          {state.name}
        </span>
      ))}
      {buttons.variants.map(variant => (
        <div key={variant.id} className="qb-ds-matrix__row">
          <span className="qb-ds-matrix__head qb-ds-matrix__variant">
            {variant.name}
          </span>
          {buttons.states.map(state => {
            const isLive = state.id === 'default';
            const isLoading =
              state.id === 'loading' || (isLive && loadingId === variant.id);

            return (
              <button
                key={state.id}
                type="button"
                className={cn(
                  'qb-ds-button',
                  variant.id === 'primary' && 'qb-ds-button--primary',
                  variant.id === 'secondary' && 'qb-ds-button--secondary',
                  variant.id === 'ghost' && 'qb-ds-button--ghost',
                  isLive && 'qb-ds-button--live',
                  state.id === 'pressed' && 'qb-ds-button--pressed',
                  state.id === 'disabled' && 'qb-ds-button--disabled',
                  isLoading && 'qb-ds-button--loading'
                )}
                disabled={!isLive}
                aria-busy={isLoading}
                tabIndex={isLive ? 0 : -1}
                onClick={isLive ? () => handlePress(variant.id) : undefined}
              >
                {isLoading ? (
                  <span className="qb-ds-button__spinner" aria-hidden="true" />
                ) : (
                  buttons.label
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
