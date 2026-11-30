import { QuboChapter } from '@/components/molecules/qubo-chapter';
import { QuboCycle } from '@/components/molecules/qubo-cycle';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import type { QuboStrategy as QuboStrategyContent } from '@/content/qubo-story.types';

type QuboStrategyProps = {
  id: string;
  strategy: QuboStrategyContent;
};

// 05 · Estrategia, todo en una pantalla. Arriba el titular; abajo, cómo gana
// Qubo: el ciclo de cuatro pasos, con la parte de la propuesta de valor que
// siente el comercio en cada uno y la decisión que lo respalda.
export function QuboStrategy({ id, strategy }: QuboStrategyProps) {
  const titleId = `${id}-title`;
  const { head } = strategy;

  return (
    <QuboChapter id={id} titleId={titleId}>
      <QuboPanel className="qb-strategy">
        <div className="qb-strategy__head" data-qb-reveal>
          <p className="qb-opener__meta">
            <span className="qb-opener__number">{head.number}</span>
            {head.eyebrow}
          </p>
          <h2 id={titleId} className="qb-strategy__title">
            {head.title}
          </h2>
        </div>
        <div className="qb-strategy__cycle">
          <h3 className="qb-spread__label">{strategy.earnLabel}</h3>
          <QuboCycle
            items={strategy.earn}
            decisionLabel={strategy.decisionLabel}
            valueLabel={strategy.valueLabel}
          />
        </div>
      </QuboPanel>
    </QuboChapter>
  );
}
