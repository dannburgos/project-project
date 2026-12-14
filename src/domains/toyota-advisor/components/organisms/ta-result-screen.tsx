import type { ToyotaRecommendation } from '../../toyota-recommendation.util';
import type { ToyotaAnswers } from '../../types/toyota-advisor.types';
import { TaResultCompare } from '../molecules/ta-result-compare';
import { TaResultCta } from '../molecules/ta-result-cta';
import { TaResultHero } from '../molecules/ta-result-hero';
import { TaResultReasons } from '../molecules/ta-result-reasons';
import { TaSiteHeader } from '../molecules/ta-site-header';

type TaResultScreenProps = {
  answers: ToyotaAnswers;
  featured: ToyotaRecommendation;
};

// El resultado en una sola pantalla: portada de la ganadora, por qué es para
// ti, el siguiente paso y la comparación con las demás opciones
export function TaResultScreen({ answers, featured }: TaResultScreenProps) {
  return (
    <div className="ta-screen">
      <TaSiteHeader />
      <TaResultHero recommendation={featured} />
      <TaResultReasons recommendation={featured} />
      <TaResultCta model={featured.model} />
      <TaResultCompare answers={answers} />
    </div>
  );
}
