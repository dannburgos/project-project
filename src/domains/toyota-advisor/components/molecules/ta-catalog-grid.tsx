import { toyotaAdvisorMessages as copy, fillTemplate } from '../../messages';
import { TOYOTA_MODEL_PHOTOS } from '../../toyota-model-photos';
import { TOYOTA_MODELS } from '../../toyota-catalog';
import { formatPrice } from '../../toyota-score.util';
import { TaVisual } from '../atoms/ta-visual';

// Los 5 modelos de menor a mayor precio, con su foto y su precio «desde»
export function TaCatalogGrid() {
  return (
    <div className="ta-catalog">
      {TOYOTA_MODELS.map(model => (
        <div key={model.id} className="ta-catalog__item">
          <TaVisual
            code={copy.visual.codes[model.id]}
            label={model.name}
            src={TOYOTA_MODEL_PHOTOS[model.id]}
            className="ta-catalog__visual"
          />
          <p className="ta-catalog__name">{model.name}</p>
          <p className="ta-note">
            {fillTemplate(copy.result.from, {
              price: formatPrice(model.priceFrom)
            })}
          </p>
        </div>
      ))}
    </div>
  );
}
