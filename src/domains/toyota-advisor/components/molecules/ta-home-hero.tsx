import { ArrowRight } from 'lucide-react';

import { toyotaAdvisorMessages as copy } from '../../messages';
import { TOYOTA_HOME_PHOTOS } from '../../toyota-model-photos';
import { TaVisual } from '../atoms/ta-visual';

type TaHomeHeroProps = {
  catalogHref: string;
};

// La portada: un banner de marca, con la foto del carro de fondo, el titular a
// la izquierda
export function TaHomeHero({ catalogHref }: TaHomeHeroProps) {
  const text = copy.home.hero;

  return (
    <section className="ta-cover">
      <TaVisual
        code={copy.visual.campaign.code}
        label={text.imageAlt}
        src={TOYOTA_HOME_PHOTOS.cover}
        tone="dark"
        className="ta-cover__visual"
        sizes="100vw"
      />
      <div className="ta-cover__copy">
        <span className="ta-cover__eyebrow">{text.eyebrow}</span>
        <h1 className="ta-cover__title">
          {text.titleTop}
          <em>{text.titleAccent}</em>
        </h1>
        <p className="ta-cover__lead">{text.lead}</p>
        <div className="ta-row">
          <a href={catalogHref} className="ta-btn ta-btn--primary">
            {text.primary}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <button type="button" className="ta-btn ta-btn--outline-dark">
            {text.secondary}
          </button>
        </div>
      </div>
    </section>
  );
}
