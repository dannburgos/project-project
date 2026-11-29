import type { CSSProperties } from 'react';

import { QuboChapter } from '@/components/molecules/qubo-chapter';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import { QuboQuote } from '@/components/molecules/qubo-quote';
import type { QuboProblem as QuboProblemContent } from '@/content/qubo-story.types';

type QuboProblemProps = {
  id: string;
  problem: QuboProblemContent;
};

// Número de cada razón, con dos cifras (01, 02, 03)
const formatStep = (index: number) => String(index + 1).padStart(2, '0');

// Orden de cada tarjeta para escalonar su entrada (--i en el CSS)
const order = (index: number) => ({ '--i': index }) as CSSProperties;

// 02 · Problema: el insight desarmado, todo en una pantalla. Arriba la idea
// con el degradado menta; debajo, las tres razones por las que gana el
// crédito informal en tarjetas numeradas; a la derecha, la pregunta guía.
export function QuboProblem({ id, problem }: QuboProblemProps) {
  const titleId = `${id}-title`;
  const { head } = problem;

  return (
    <QuboChapter id={id} titleId={titleId}>
      <QuboPanel className="qb-problem">
        <div className="qb-problem__main">
          <div className="qb-problem__head" data-qb-reveal>
            <p className="qb-opener__meta">
              <span className="qb-opener__number">{head.number}</span>
              {head.eyebrow}
            </p>
            <p className="qb-problem__label">{problem.insightLabel}</p>
            <h2 id={titleId} className="qb-problem__statement">
              {problem.insight}
            </h2>
          </div>
          <ol className="qb-problem__reasons">
            {problem.reasons.map((reason, index) => (
              <li
                key={reason}
                className="qb-problem__reason"
                data-qb-reveal
                style={order(index)}
              >
                <span className="qb-problem__step" aria-hidden="true">
                  {formatStep(index)}
                </span>
                {reason}
              </li>
            ))}
          </ol>
        </div>
        <div className="qb-problem__aside">
          <QuboQuote
            label={problem.hmwLabel}
            text={problem.hmw}
            variant="inline"
          />
        </div>
      </QuboPanel>
    </QuboChapter>
  );
}
