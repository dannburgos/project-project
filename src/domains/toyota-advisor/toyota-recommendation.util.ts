import { toyotaAdvisorMessages as copy } from './messages';
import { TOYOTA_MODEL_DETAILS } from './toyota-model-details';
import { TOYOTA_QUESTION_PARTS } from './toyota-questions';
import { collectScoredTags, rankModels } from './toyota-score.util';
import type {
  ToyotaAnswers,
  ToyotaModel,
  ToyotaTag
} from './types/toyota-advisor.types';

// Una razón explicada: el dato de la ficha y la etiqueta pedida a la que
// responde (sin etiqueta, es un dato extra)
export type ToyotaExplainedReason = {
  text: string;
  tag?: ToyotaTag;
};

export type ToyotaRecommendation = {
  model: ToyotaModel;
  points: number;
  prioritiesMet: number;
  prioritiesTotal: number;
  // Nombres de las prioridades que cumple
  metPriorities: readonly string[];
  reasons: readonly ToyotaExplainedReason[];
  gap?: string;
};

// Las prioridades que suman (Seguridad no cuenta: la cumplen todos)
export function getPriorityTags(answers: ToyotaAnswers): ToyotaTag[] {
  const part = TOYOTA_QUESTION_PARTS.find(item => item.id === 'priorities');
  return (answers.priorities ?? []).flatMap(id => {
    const tag = part?.options.find(option => option.id === id)?.tag;
    return tag ? [tag] : [];
  });
}

// Las razones de un modelo: primero las que responden a algo que se pidió,
// en el orden de su ficha
export function explainReasons(
  model: ToyotaModel,
  answers: ToyotaAnswers
): ToyotaExplainedReason[] {
  const requested = new Set(collectScoredTags(answers).map(item => item.tag));
  const explained = TOYOTA_MODEL_DETAILS[model.id].reasons.map(reason => ({
    text: reason.text,
    tag: reason.tags.find(tag => requested.has(tag))
  }));
  return [
    ...explained.filter(reason => reason.tag),
    ...explained.filter(reason => !reason.tag)
  ];
}

// El resultado: 1 destacado y hasta 2 alternativas dentro del presupuesto,
// cada uno con sus razones unidas a lo que la persona pidió
export function buildRecommendations(
  answers: ToyotaAnswers
): ToyotaRecommendation[] {
  const priorities = getPriorityTags(answers);

  return rankModels(answers)
    .filter(item => item.isInBudget)
    .slice(0, 3)
    .map(({ model, points }) => {
      const met = priorities.filter(tag => model.tags.includes(tag));
      return {
        model,
        points,
        prioritiesMet: met.length,
        prioritiesTotal: priorities.length,
        metPriorities: met.map(tag => copy.tags[tag]),
        reasons: explainReasons(model, answers),
        gap: TOYOTA_MODEL_DETAILS[model.id].gap
      };
    });
}
