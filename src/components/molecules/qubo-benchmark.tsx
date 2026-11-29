import { QuboVisual } from '@/components/atoms/qubo-visual';
import type { QuboComparison } from '@/content/qubo-story.types';

type QuboBenchmarkProps = {
  comparison: QuboComparison;
  label: string;
};

// Benchmark en un solo cuadro. Los atributos van una sola vez, en una
// columna menta a la izquierda, como índice; los tres competidores comparten
// un bloque oscuro, cada uno con su logo redondo arriba. Al pasar el cursor
// por una fila se enciende en todo el cuadro.
export function QuboBenchmark({ comparison, label }: QuboBenchmarkProps) {
  const { attributeLabel, attributes, competitors } = comparison;

  return (
    <div className="qb-bench-scroll" role="region" aria-label={label}>
      <div className="qb-bench" data-qb-reveal>
        <ul className="qb-bench__attrs">
          <li className="qb-bench__corner">{attributeLabel}</li>
          {attributes.map((attribute, index) => (
            <li
              key={attribute}
              className="qb-bench__attr"
              data-attribute={index}
            >
              {attribute}
            </li>
          ))}
        </ul>
        {competitors.map(competitor => (
          <dl key={competitor.name} className="qb-bench__col">
            <div className="qb-bench__head">
              <QuboVisual visual={competitor.logo} className="qb-bench__logo" />
              <div className="qb-bench__titles">
                <p className="qb-bench__kind">{competitor.kind}</p>
                <p className="qb-bench__name">{competitor.name}</p>
              </div>
            </div>
            {attributes.map((attribute, attributeIndex) => (
              <div
                key={attribute}
                className="qb-bench__cell"
                data-attribute={attributeIndex}
              >
                <dt className="qb-sr">{attribute}</dt>
                <dd>{competitor.values[attributeIndex]}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
    </div>
  );
}
