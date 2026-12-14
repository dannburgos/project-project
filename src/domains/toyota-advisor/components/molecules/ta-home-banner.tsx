import { ArrowRight, CalendarDays, FileText, MapPin } from 'lucide-react';

import { toyotaAdvisorMessages as copy } from '../../messages';
import { TOYOTA_HOME_PHOTOS } from '../../toyota-model-photos';
import { TaVisual } from '../atoms/ta-visual';

const SERVICE_ICONS = [FileText, CalendarDays, MapPin] as const;

// El cierre del home: la invitación a cotizar con su foto y, al lado, tres
// servicios
export function TaHomeBanner() {
  const text = copy.home.banner;

  return (
    <section className="ta-promo">
      <div className="ta-promo__card">
        <TaVisual
          code={copy.visual.side.code}
          label={text.image}
          src={TOYOTA_HOME_PHOTOS.banner}
          tone="dark"
          className="ta-promo__visual"
        />
        <div className="ta-promo__copy">
          <h2 className="ta-promo__title">
            {text.title}
            <em>{text.accent}</em>
          </h2>
          <p>{text.text}</p>
          <button type="button" className="ta-btn ta-btn--primary">
            {text.cta}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul className="ta-promo__list">
        {text.services.map((service, index) => {
          const Icon = SERVICE_ICONS[index];
          return (
            <li key={service.title} className="ta-promo__item">
              <Icon className="ta-promo__icon" aria-hidden="true" />
              <span>
                {service.title}
                <br />
                {service.note}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
