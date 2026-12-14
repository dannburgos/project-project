'use client';

import { useState } from 'react';

import { buildSaid, toggleAnswer } from '../toyota-view.util';
import { TOYOTA_QUESTIONS } from '../toyota-questions';
import type {
  ToyotaAnswers,
  ToyotaQuestion,
  ToyotaQuestionPart
} from '../types/toyota-advisor.types';

const MAX_PRIORITIES = 3;

// Estado de una pantalla de pregunta: lo que la persona elige en cada parte,
// y lo que ya respondió antes
export function useAdvisorQuestion(
  question: ToyotaQuestion,
  initialAnswers: ToyotaAnswers
) {
  const [answers, setAnswers] = useState<ToyotaAnswers>(initialAnswers);

  const getSelected = (partId: string) => answers[partId] ?? [];

  const isLimitReached = (part: ToyotaQuestionPart) =>
    part.kind === 'upToThree' && getSelected(part.id).length >= MAX_PRIORITIES;

  const handleToggle = (part: ToyotaQuestionPart, optionId: string) =>
    setAnswers(current => {
      const selected = current[part.id] ?? [];
      const isAdding = !selected.includes(optionId);
      if (isAdding && isLimitReached(part)) return current;
      return {
        ...current,
        [part.id]: toggleAnswer(part, selected, optionId)
      };
    });

  const previousBlocks = TOYOTA_QUESTIONS.filter(
    item => item.number < question.number
  ).map(item => item.block);

  const canContinue = question.parts.every(
    part => part.isOptional || getSelected(part.id).length > 0
  );

  return {
    getSelected,
    isLimitReached,
    handleToggle,
    said: buildSaid(answers, previousBlocks),
    canContinue,
    maxPriorities: MAX_PRIORITIES
  };
}
