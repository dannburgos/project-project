import { toyotaAdvisorMessages as copy, fillTemplate } from './messages';
import { TOYOTA_MODEL_DETAILS } from './toyota-model-details';
import { getPriorityTags } from './toyota-recommendation.util';
import {
  collectScoredTags,
  formatPrice,
  getBudgetMax
} from './toyota-score.util';
import type {
  ToyotaAnswers,
  ToyotaRankedModel,
  ToyotaTag
} from './types/toyota-advisor.types';
import type { ToyotaSpecKey } from './types/toyota-model-details.types';

export type ToyotaCompareCell = {
  lines: readonly string[];
  isBest?: boolean;
  isMuted?: boolean;
};

export type ToyotaCompareRow = {
  key: string;
  label: string;
  cells: readonly ToyotaCompareCell[];
};

// Filas de la ficha. Una fila marca su mejor valor solo si responde a algo
// que se pidió (el largo, si se pidió ciudad: gana el más corto)
const SPEC_ROWS: readonly {
  key: ToyotaSpecKey;
  better?: { when: ToyotaTag; is: 'high' | 'low' };
}[] = [
  { key: 'seats', better: { when: 'sevenSeats', is: 'high' } },
  { key: 'engine' },
  { key: 'power', better: { when: 'power', is: 'high' } },
  { key: 'transmission' },
  { key: 'traction' },
  { key: 'length', better: { when: 'city', is: 'low' } },
  { key: 'height', better: { when: 'space', is: 'high' } },
  { key: 'clearance', better: { when: 'space', is: 'high' } },
  { key: 'airbags' },
  { key: 'payload', better: { when: 'cargo', is: 'high' } }
];

// La tabla de la comparación: presupuesto, lo que cumple y lo que le falta
// a cada modelo, la ficha y sus versiones
export function buildCompareRows(
  ranked: readonly ToyotaRankedModel[],
  answers: ToyotaAnswers
): ToyotaCompareRow[] {
  const text = copy.resultPage;
  const models = ranked.map(item => item.model);
  const asked = [...new Set(collectScoredTags(answers).map(item => item.tag))];
  const priorities = getPriorityTags(answers);
  const budgetMax = getBudgetMax(answers);
  const joinTags = (tags: readonly ToyotaTag[]) =>
    tags.map(tag => copy.tags[tag]).join(' · ');

  const specRows: ToyotaCompareRow[] = SPEC_ROWS.map(row => {
    const specs = models.map(
      model => TOYOTA_MODEL_DETAILS[model.id].specs[row.key]
    );
    const values = specs.flatMap(spec =>
      spec.value === undefined ? [] : [spec.value]
    );
    const pick = row.better?.is === 'low' ? Math.min : Math.max;
    const target =
      row.better && asked.includes(row.better.when)
        ? pick(...values)
        : undefined;
    return {
      key: row.key,
      label: copy.specs[row.key],
      cells: specs.map(spec => ({
        lines: [spec.text ?? text.unavailable],
        isBest: target !== undefined && spec.value === target,
        isMuted: !spec.text
      }))
    };
  });

  return [
    {
      key: 'budget',
      label: text.rows.budget,
      cells: ranked.map(({ model, isInBudget }) => ({
        lines: [
          isInBudget
            ? text.inBudget
            : fillTemplate(text.over, {
                amount: formatPrice(model.priceFrom - (budgetMax ?? 0))
              })
        ],
        isBest: isInBudget,
        isMuted: !isInBudget
      }))
    },
    {
      key: 'met',
      label: text.rows.met,
      cells: models.map(model => {
        const met = asked.filter(tag => model.tags.includes(tag));
        return {
          lines: [met.length > 0 ? joinTags(met) : text.nothing],
          isBest: priorities.every(tag => model.tags.includes(tag))
        };
      })
    },
    {
      key: 'missing',
      label: text.rows.missing,
      cells: models.map(model => {
        const missing = asked.filter(tag => !model.tags.includes(tag));
        return {
          lines: [missing.length > 0 ? joinTags(missing) : text.complete],
          isMuted: missing.length > 0
        };
      })
    },
    {
      key: 'price',
      label: text.rows.price,
      cells: models.map(model => ({
        lines: [formatPrice(model.priceFrom)]
      }))
    },
    {
      key: 'type',
      label: text.rows.type,
      cells: models.map(model => ({ lines: [model.body] }))
    },
    ...specRows,
    {
      key: 'versions',
      label: text.rows.versions,
      cells: models.map(model => ({
        lines: TOYOTA_MODEL_DETAILS[model.id].versions.map(
          version => `${version.name} · ${formatPrice(version.price)}`
        )
      }))
    }
  ];
}
