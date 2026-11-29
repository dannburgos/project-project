import { QuboVisual } from '@/components/atoms/qubo-visual';
import { QuboPanel } from '@/components/molecules/qubo-panel';
import type { QuboCover as QuboCoverContent } from '@/content/qubo-story.types';

type QuboCoverProps = {
  cover: QuboCoverContent;
};

// Portada: la primera vista ocupa toda la pantalla, con el brillo verde de la
// marca de fondo. A un lado, el nombre gigante con su firma, la frase del
// producto y los créditos (como los de Made You Look); al otro, la imagen
// principal.
export function QuboCover({ cover }: QuboCoverProps) {
  return (
    <header className="qb-part qb-cover">
      <QuboPanel className="qb-cover__hero">
        <div className="qb-cover__glow" aria-hidden="true" />

        <div className="qb-cover__copy">
          <p className="qb-cover__eyebrow">{cover.eyebrow}</p>
          <h1 className="qb-cover__title">
            <span className="qb-cover__name">{cover.title}</span>
            <span className="qb-cover__byline">{cover.byline}</span>
          </h1>
          <p className="qb-cover__tagline">{cover.tagline}</p>
          <dl className="qb-credits">
            {cover.credits.map(credit => (
              <div key={credit.label} className="qb-credits__item">
                <dt className="qb-credits__label">{credit.label}</dt>
                <dd className="qb-credits__value">{credit.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="qb-cover__stage">
          <QuboVisual visual={cover.visual} className="qb-cover__visual" />
        </div>
      </QuboPanel>
    </header>
  );
}
