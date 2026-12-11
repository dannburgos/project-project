import { toyotaAdvisorMessages as copy } from '../../messages';
import type { ToyotaRecommendation } from '../../toyota-recommendation.util';
import { TaVisual } from '../atoms/ta-visual';

type TaResultReasonsProps = {
  recommendation: ToyotaRecommendation;
};

const CARD_COUNT = 3;

// «Por qué es para ti»: tres tarjetas, una por cada cosa pedida que cumple
export function TaResultReasons({ recommendation }: TaResultReasonsProps) {
  const text = copy.resultPage;
  const cards = recommendation.reasons
    .flatMap(({ tag, text: detail }) => (tag ? [{ tag, detail }] : []))
    .slice(0, CARD_COUNT);

  return (
    <section className="ta-why">
      <div className="ta-why__head">
        <div>
          <span className="ta-why__eyebrow">{text.reasonsEyebrow}</span>
          <h3 className="ta-why__title">{text.reasonsTitle}</h3>
        </div>
        <p className="ta-why__lead">{text.reasonsLead}</p>
      </div>
      <ul className="ta-why__cards">
        {cards.map((card, index) => (
          <li key={card.detail} className="ta-why__card">
            <TaVisual
              code={String(index + 1).padStart(2, '0')}
              label={text.reasonImages[card.tag]}
              className="ta-why__visual"
            />
            <div className="ta-why__body">
              <h4 className="ta-why__name">{copy.tags[card.tag]}</h4>
              <p>{card.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
