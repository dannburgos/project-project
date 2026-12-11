import { ArrowRight } from 'lucide-react';

import { toyotaAdvisorMessages as copy } from '../../messages';
import { getFrameId } from '../molecules/ta-board-frame';
import { TaCatalogGrid } from '../molecules/ta-catalog-grid';
import { TaHomeBanner } from '../molecules/ta-home-banner';
import { TaHomeHero } from '../molecules/ta-home-hero';
import { TaLoaderStage } from '../molecules/ta-loader-stage';
import { TaRadar } from '../molecules/ta-radar';
import { TaSiteFooter } from '../molecules/ta-site-footer';
import { TaSiteHeader } from '../molecules/ta-site-header';

const CATALOG_ID = 'ta-catalog';

// Tablero estático: «Empezar asesoría» lleva a la pantalla de la pregunta 1 y
// «Ver catálogo» al catálogo de esta misma pantalla
const HOME_LINKS = {
  start: `#${getFrameId('02')}`,
  catalog: `#${CATALOG_ID}`
};

// El home en oscuro: portada, la dinámica de la asesoría, el cierre y el
// catálogo
export function TaHomeScreen() {
  const { headerCta, module, catalog } = copy.home;

  return (
    <div className="ta-screen ta-home">
      <TaSiteHeader
        isDark
        action={
          <a href={HOME_LINKS.start} className="ta-btn ta-btn--primary">
            {headerCta}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        }
      />
      <TaHomeHero catalogHref={HOME_LINKS.catalog} />

      <section className="ta-quest">
        <div className="ta-quest__panel">
          <div className="ta-quest__copy">
            <div>
              <span className="ta-quest__eyebrow">{module.eyebrow}</span>
              <h2 className="ta-quest__title">{module.title}</h2>
            </div>
            <a href={HOME_LINKS.start} className="ta-btn ta-btn--primary">
              {module.primary}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <TaRadar
            mode="lock"
            stage={<TaLoaderStage label={module.animation} />}
            className="ta-quest__radar"
          />
        </div>
      </section>

      <TaHomeBanner />

      <section id={CATALOG_ID} className="ta-catalog-section">
        <div className="ta-catalog-section__head">
          <h2 className="ta-d2">{catalog.title}</h2>
          <span className="ta-text-button">{catalog.link}</span>
        </div>
        <TaCatalogGrid />
      </section>

      <TaSiteFooter />
    </div>
  );
}
