import { CarFront } from 'lucide-react';

import { toyotaAdvisorMessages as copy, fillTemplate } from '../../messages';
import { TOYOTA_MODEL_DETAILS } from '../../toyota-model-details';
import { formatPrice } from '../../toyota-score.util';
import type { ToyotaModel } from '../../types/toyota-advisor.types';
import { TaVisual } from '../atoms/ta-visual';

type TaResultCtaProps = {
  model: ToyotaModel;
};

// El cierre: la invitación a probar el carro, con su versión de entrada
export function TaResultCta({ model }: TaResultCtaProps) {
  const text = copy.resultPage;
  const [entry] = TOYOTA_MODEL_DETAILS[model.id].versions;

  return (
    <section className="ta-next">
      <div className="ta-next__copy">
        <span className="ta-next__eyebrow">{text.ctaEyebrow}</span>
        <h3 className="ta-next__title">
          {text.ctaTitle}
          <em>{fillTemplate(text.ctaAccent, { model: model.name })}</em>
        </h3>
        <div className="ta-next__box">
          <CarFront className="ta-next__icon" aria-hidden="true" />
          <p>
            <b>
              {fillTemplate(text.ctaBoxTitle, {
                version: entry.name,
                price: formatPrice(entry.price)
              })}
            </b>
            <span>{text.ctaBoxNote}</span>
          </p>
        </div>
        <div className="ta-row">
          <button type="button" className="ta-btn ta-btn--primary">
            {text.testDrive}
          </button>
          <button type="button" className="ta-btn ta-btn--outline-dark">
            {text.quote}
          </button>
        </div>
      </div>
      <TaVisual
        code={copy.visual.side.code}
        label={text.ctaImage}
        className="ta-next__visual"
      />
    </section>
  );
}
