import { QuboVisual } from '@/components/atoms/qubo-visual';
import { QuboChapter } from '@/components/molecules/qubo-chapter';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import type { QuboOpportunity as QuboOpportunityContent } from '@/content/qubo-story.types';

type QuboOpportunityProps = {
  id: string;
  opportunity: QuboOpportunityContent;
};

// 01 · Contexto. El titular manda: abre el módulo a tamaño de capítulo y,
// bajo una línea fina, el 81,2% junto a la oportunidad.
export function QuboOpportunity({ id, opportunity }: QuboOpportunityProps) {
  const titleId = `${id}-title`;
  const { head } = opportunity;

  return (
    <QuboChapter id={id} titleId={titleId}>
      <QuboPanel className="qb-intro">
        <div className="qb-intro__top" data-qb-reveal>
          <div className="qb-intro__head">
            <p className="qb-intro__eyebrow">
              <span className="qb-intro__number">{head.number}</span>
              {head.eyebrow}
            </p>
            <h2 id={titleId} className="qb-intro__title">
              {head.title}
            </h2>
          </div>
          <QuboVisual
            visual={opportunity.visual}
            className="qb-intro__visual"
          />
        </div>
        <div className="qb-intro__layout" data-qb-reveal>
          <p className="qb-intro__figure">
            <span className="qb-intro__number-big">{opportunity.figure}</span>
            <span className="qb-intro__caption">
              {opportunity.figureCaption}
            </span>{' '}
          </p>
          <div className="qb-intro__body">
            <h3 className="qb-intro__label">{opportunity.opportunityLabel}</h3>
            <p className="qb-intro__text">{opportunity.opportunity}</p>
          </div>
          <div className="qb-intro__body">
            <h3 className="qb-intro__label">{opportunity.proposalLabel}</h3>
            <p className="qb-intro__text">{opportunity.proposal}</p>
          </div>
        </div>
      </QuboPanel>
    </QuboChapter>
  );
}
