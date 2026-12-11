import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';
import { toyotaAdvisorMessages as copy } from '../../messages';
import { TOYOTA_BUDGET_RANGES, TOYOTA_MODELS } from '../../toyota-catalog';
import { getRulerPosition } from '../../toyota-view.util';

type TaBudgetRulerProps = {
  selectedId?: string;
  onSelect?: (rangeId: string) => void;
};

// El presupuesto sobre una regla: los 4 rangos arriba y, debajo, cada modelo
// en el lugar de su precio «desde». Los que quedan fuera, apagados
export function TaBudgetRuler({ selectedId, onSelect }: TaBudgetRulerProps) {
  const max = TOYOTA_BUDGET_RANGES.find(range => range.id === selectedId)?.max;

  return (
    <div className="ta-ruler">
      <div className="ta-ruler__bands" role="radiogroup">
        {TOYOTA_BUDGET_RANGES.map(range => {
          const band =
            copy.advisor.bands[range.id as keyof typeof copy.advisor.bands];
          const isOn = range.id === selectedId;
          return (
            <button
              key={range.id}
              type="button"
              role="radio"
              aria-checked={isOn}
              className={cn('ta-ruler__band', isOn && 'ta-ruler__band--on')}
              onClick={() => onSelect?.(range.id)}
            >
              <small>{band.prefix}</small>
              {band.value}
            </button>
          );
        })}
      </div>
      <div className="ta-ruler__track">
        {TOYOTA_MODELS.map((model, index) => (
          <span
            key={model.id}
            className={cn(
              'ta-ruler__pin',
              index % 2 === 1 && 'ta-ruler__pin--low',
              max !== undefined && model.priceFrom > max && 'ta-ruler__pin--out'
            )}
            style={
              {
                '--at': `${getRulerPosition(model.priceFrom)}%`
              } as CSSProperties
            }
          >
            <i aria-hidden="true" />
            {model.name}
          </span>
        ))}
      </div>
    </div>
  );
}
