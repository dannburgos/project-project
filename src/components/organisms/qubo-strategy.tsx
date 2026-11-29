import { QuboChapter } from '@/components/molecules/qubo-chapter';
import { QuboCycle } from '@/components/molecules/qubo-cycle';
import { QuboOpener } from '@/components/molecules/qubo-opener';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import { QuboQuote } from '@/components/molecules/qubo-quote';
import type { QuboStrategy as QuboStrategyContent } from '@/content/qubo-story.types';

type QuboStrategyProps = {
  id: string;
  strategy: QuboStrategyContent;
};

// 05 · Estrategia. La propuesta de valor como cita y cómo gana Qubo, como un
// ciclo de cuatro pasos con la decisión que respalda cada uno.
export function QuboStrategy({ id, strategy }: QuboStrategyProps) {
  const titleId = `${id}-title`;

  return (
    <QuboChapter id={id} titleId={titleId}>
      <QuboOpener head={strategy.head} titleId={titleId} />
      <QuboQuote label={strategy.valueLabel} text={strategy.value} />
      <QuboPanel className="qb-spread qb-spread--cycle">
        <h3 className="qb-spread__label">{strategy.earnLabel}</h3>
        <QuboCycle
          items={strategy.earn}
          decisionLabel={strategy.decisionLabel}
        />
      </QuboPanel>
    </QuboChapter>
  );
}
