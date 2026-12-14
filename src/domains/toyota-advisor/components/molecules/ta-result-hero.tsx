import { CarFront, CircleCheck, Tag } from 'lucide-react';

import { toyotaAdvisorMessages as copy, fillTemplate } from '../../messages';
import type { ToyotaRecommendation } from '../../toyota-recommendation.util';
import { formatPrice } from '../../toyota-score.util';
import { TOYOTA_MODEL_DETAILS } from '../../toyota-model-details';
import { TaVisual } from '../atoms/ta-visual';

type TaResultHeroProps = {
  recommendation: ToyotaRecommendation;
};

// La portada del resultado: el nombre del ganador a la izquierda, su foto a
// la derecha y abajo tres datos
export function TaResultHero({ recommendation }: TaResultHeroProps) {
  const text = copy.resultPage;
  const { model, prioritiesMet, prioritiesTotal } = recommendation;
  const facts = [
    {
      icon: CircleCheck,
      label: text.facts.match,
      value: fillTemplate(text.matchValue, {
        met: prioritiesMet,
        total: prioritiesTotal
      })
    },
    {
      icon: Tag,
      label: text.facts.price,
      value: formatPrice(model.priceFrom)
    },
    { icon: CarFront, label: text.facts.engine, value: model.engine }
  ];

  return (
    <section className="ta-hit">
      <TaVisual
        code={copy.visual.codes[model.id]}
        label={fillTemplate(text.heroImage, { model: model.name })}
        className="ta-hit__visual"
      />
      <div className="ta-hit__top">
        <span>{copy.result.featuredTag}</span>
        <span>{TOYOTA_MODEL_DETAILS[model.id].summary}</span>
      </div>
      <div className="ta-hit__copy">
        <h2 className="ta-hit__title">
          {text.heroTitle}
          <em>{model.name}</em>
        </h2>
        <div className="ta-row">
          <button type="button" className="ta-btn ta-btn--primary">
            {text.heroCta}
          </button>
          <a href="#ta-compare" className="ta-btn ta-btn--outline-dark">
            {text.heroSecondary}
          </a>
        </div>
      </div>
      <ul className="ta-hit__facts">
        {facts.map(({ icon: Icon, label, value }) => (
          <li key={label} className="ta-hit__fact">
            <Icon className="ta-hit__icon" aria-hidden="true" />
            <span>
              {label}
              <b>{value}</b>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
