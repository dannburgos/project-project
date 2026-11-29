import { QuboChapter } from '@/components/molecules/qubo-chapter';
import { QuboOpener } from '@/components/molecules/qubo-opener';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import { QuboQuote } from '@/components/molecules/qubo-quote';
import { QuboStack } from '@/components/molecules/qubo-stack';
import { QuboBenchmark } from '@/components/molecules/qubo-benchmark';
import type { QuboResearch as QuboResearchContent } from '@/content/qubo-story.types';

type QuboResearchProps = {
  id: string;
  research: QuboResearchContent;
};

// 03 · Research. El titular se queda fijo con el benchmark debajo (un solo
// cuadro con los logos); al bajar, el cuadro se apaga y en su lugar aparece
// la hipótesis, pieza por pieza.
export function QuboResearch({ id, research }: QuboResearchProps) {
  const titleId = `${id}-title`;
  const { hypothesis, hypothesisLabels } = research;
  const details = [
    { label: hypothesisLabels.signal, text: hypothesis.signal },
    { label: hypothesisLabels.evidence, text: hypothesis.evidence },
    { label: hypothesisLabels.decision, text: hypothesis.decision }
  ];

  return (
    <QuboChapter id={id} titleId={titleId}>
      <QuboStack>
        <div className="qb-stack__pin">
          <QuboOpener head={research.head} titleId={titleId} />
          <div className="qb-stack__stage">
            <QuboPanel className="qb-spread qb-spread--snug qb-stack__base">
              <QuboBenchmark
                comparison={research.comparison}
                label={research.comparisonLabel}
              />
            </QuboPanel>
            <div className="qb-stack__front">
              <QuboQuote
                label={research.hypothesesLabel}
                text={hypothesis.title}
              >
                <dl className="qb-quote__details">
                  {details.map(detail => (
                    <div key={detail.label} className="qb-quote__detail">
                      <dt>{detail.label}</dt>
                      <dd>{detail.text}</dd>
                    </div>
                  ))}
                </dl>
              </QuboQuote>
            </div>
          </div>
        </div>
      </QuboStack>
    </QuboChapter>
  );
}
