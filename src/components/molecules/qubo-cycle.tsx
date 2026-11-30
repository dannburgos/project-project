import type { QuboCycleStep } from '@/content/qubo-story.types';

type QuboCycleProps = {
  items: readonly QuboCycleStep[];
  decisionLabel: string;
  valueLabel?: string;
};

// Ciclo de pasos numerados (01, 02, 03…). Si el paso tiene una parte de la
// propuesta de valor, va resaltada bajo el título; al pie, la decisión que lo
// respalda.
export function QuboCycle({
  items,
  decisionLabel,
  valueLabel
}: QuboCycleProps) {
  return (
    <ol className="qb-cycle">
      {items.map((item, index) => (
        <li key={item.title} className="qb-cycle__item" data-qb-reveal>
          <span className="qb-cycle__number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h4 className="qb-cycle__title">{item.title}</h4>
          {item.value && (
            <p className="qb-cycle__value">
              {valueLabel && (
                <span className="qb-cycle__value-label">{valueLabel}</span>
              )}
              <span className="qb-cycle__value-text">{item.value}</span>
            </p>
          )}
          <p className="qb-cycle__text">{item.text}</p>
          <p className="qb-cycle__decision">
            <span className="qb-cycle__decision-label">{decisionLabel}</span>
            {item.decision}
          </p>
        </li>
      ))}
    </ol>
  );
}
