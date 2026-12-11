import { toyotaAdvisorMessages as copy, fillTemplate } from './messages';
import { TOYOTA_BUDGET_RANGES } from './toyota-catalog';
import { TOYOTA_QUESTIONS } from './toyota-questions';
import type {
  ToyotaAnswers,
  ToyotaBlockId,
  ToyotaQuestionPart,
  ToyotaTag
} from './types/toyota-advisor.types';

// Elegir o quitar una respuesta según el tipo de parte: en las de una sola
// respuesta reemplaza; en las de varias suma o quita; «Aún no lo sé» limpia
export function toggleAnswer(
  part: ToyotaQuestionPart,
  previous: readonly string[],
  optionId: string
): readonly string[] {
  const option = part.options.find(item => item.id === optionId);
  const isOn = previous.includes(optionId);
  if (part.kind === 'single' || option?.isUnsure) {
    return isOn ? [] : [optionId];
  }
  const withoutUnsure = previous.filter(
    id => !part.options.find(item => item.id === id)?.isUnsure
  );
  return isOn
    ? withoutUnsure.filter(id => id !== optionId)
    : [...withoutUnsure, optionId];
}

// «a, b y c»
export function joinList(items: readonly string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')}${copy.radar.and}${items.at(-1)}`;
}

// «Camioneta o SUV» → «camioneta o SUV» (las siglas se quedan igual)
export function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

type ChosenOption = {
  partId: string;
  label: string;
  shortLabel: string;
  tag?: ToyotaTag;
};

// Las respuestas elegidas de un bloque (sin «Aún no lo sé»), en orden
function getChosen(answers: ToyotaAnswers, block: ToyotaBlockId) {
  const question = TOYOTA_QUESTIONS.find(item => item.block === block);
  return (question?.parts ?? []).flatMap(part =>
    (answers[part.id] ?? []).flatMap<ChosenOption>(id => {
      const option = part.options.find(item => item.id === id);
      if (!option || option.isUnsure) return [];
      return [
        {
          partId: part.id,
          label: option.label,
          shortLabel: option.shortLabel ?? option.label,
          tag: option.tag
        }
      ];
    })
  );
}

export type ToyotaSaidItem = { label: string; value: string };

// Lo ya respondido, en una línea por bloque. En el resultado solo cuenta lo
// que suma (por eso ahí no aparecen «Carretera» ni las personas)
export function buildSaid(
  answers: ToyotaAnswers,
  blocks: readonly ToyotaBlockId[],
  isScoredOnly = false
): ToyotaSaidItem[] {
  return blocks.flatMap(block => {
    const chosen = getChosen(answers, block).filter(
      option => !isScoredOnly || option.tag || block === 'budget'
    );
    if (chosen.length === 0) return [];
    return [
      {
        label: copy.said[block],
        value: chosen.map(option => option.shortLabel).join(' · ')
      }
    ];
  });
}

export type ToyotaProfileRow = {
  block: ToyotaBlockId;
  label: string;
  value: string;
  note: string;
};

// Las filas del perfil: lo respondido y cómo cuenta para el sistema
export function buildProfileRows(answers: ToyotaAnswers): ToyotaProfileRow[] {
  const blocks: readonly ToyotaBlockId[] = [
    'use',
    'car',
    'priorities',
    'budget'
  ];
  return blocks.map(block => {
    const chosen = getChosen(answers, block);
    const value = chosen
      .map(option =>
        option.partId === 'people'
          ? fillTemplate(copy.profile.people, { value: option.shortLabel })
          : block === 'budget'
            ? option.label
            : option.shortLabel
      )
      .join(' · ');
    const tags = [
      ...new Set(chosen.flatMap(option => (option.tag ? [option.tag] : [])))
    ];
    const note =
      block === 'budget'
        ? copy.profile.budgetNote
        : fillTemplate(copy.profile.countsAs, {
            list: tags.map(tag => copy.countsAs[tag]).join(', ')
          });
    return { block, label: copy.profile.rows[block], value, note };
  });
}

// Lugar de un precio sobre la regla del presupuesto: cada rango ocupa un
// cuarto de la regla; el primero arranca en $80 M y el último llega a $260 M
const RULER_START = 80_000_000;
const RULER_END = 260_000_000;

export function getRulerPosition(price: number): number {
  const edges = [
    RULER_START,
    ...TOYOTA_BUDGET_RANGES.flatMap(range =>
      range.max === undefined ? [] : [range.max]
    ),
    RULER_END
  ];
  const band = Math.max(
    0,
    edges.findIndex((edge, index) => price <= edges[index + 1] && price >= edge)
  );
  const share = 100 / (edges.length - 1);
  const within = (price - edges[band]) / (edges[band + 1] - edges[band]);
  return Math.round((band + within) * share * 10) / 10;
}
