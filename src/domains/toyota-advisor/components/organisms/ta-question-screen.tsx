'use client';

import { useAdvisorQuestion } from '../../hooks/use-advisor-question';
import { toyotaAdvisorMessages as copy, fillTemplate } from '../../messages';
import { TOYOTA_QUESTIONS } from '../../toyota-questions';
import type {
  ToyotaAnswers,
  ToyotaQuestionPart
} from '../../types/toyota-advisor.types';
import { TaChipOption } from '../atoms/ta-chip-option';
import { TaOption } from '../atoms/ta-option';
import { TaBudgetRuler } from '../molecules/ta-budget-ruler';
import { TaPrioritySlots } from '../molecules/ta-priority-slots';
import { TaRadar } from '../molecules/ta-radar';
import { TaSaid } from '../molecules/ta-said';
import { TaSiteHeader } from '../molecules/ta-site-header';
import { TaStepRail } from '../molecules/ta-step-rail';

type TaQuestionScreenProps = {
  questionId: string;
  initialAnswers: ToyotaAnswers;
};

// Una pregunta de la asesoría en el panel oscuro: a la izquierda el avance,
// la pregunta, sus respuestas y lo ya respondido; a la derecha el radar sin
// adelantar ningún modelo
export function TaQuestionScreen({
  questionId,
  initialAnswers
}: TaQuestionScreenProps) {
  const question =
    TOYOTA_QUESTIONS.find(item => item.id === questionId) ??
    TOYOTA_QUESTIONS[0];
  const state = useAdvisorQuestion(question, initialAnswers);
  const advisor = copy.advisor;
  const [mainPart] = question.parts;
  const selected = state.getSelected(mainPart.id);
  const isFirst = question.number === 1;
  const isLast = question.number === TOYOTA_QUESTIONS.length;

  const counter = fillTemplate(advisor.counter, {
    current: question.number,
    total: TOYOTA_QUESTIONS.length,
    block: question.isOptional
      ? advisor.optional
      : advisor.blocks[question.block]
  });

  const renderChips = (part: ToyotaQuestionPart, hideSelected = false) =>
    part.options
      .filter(option => !hideSelected || !selected.includes(option.id))
      .map(option => (
        <TaChipOption
          key={option.id}
          label={option.label}
          isSoft={option.isUnsure}
          isSelected={state.getSelected(part.id).includes(option.id)}
          isDisabled={
            state.isLimitReached(part) &&
            !state.getSelected(part.id).includes(option.id)
          }
          onSelect={() => state.handleToggle(part, option.id)}
        />
      ));

  return (
    <div className="ta-screen">
      <TaSiteHeader />
      <section className="ta-msec">
        <div className="ta-panel">
          <div className="ta-panel__main">
            <TaStepRail currentNumber={question.number} />
            <span className="ta-eyebrow">{counter}</span>
            <h3 className="ta-ask-title">
              {question.title}
              {question.help && (
                <span className="ta-ask-title__help">{question.help}</span>
              )}
            </h3>

            {question.block === 'use' && (
              <div className="ta-options" role="group">
                {mainPart.options.map(option => (
                  <TaOption
                    key={option.id}
                    label={option.label}
                    isSoft={option.isUnsure}
                    isSelected={selected.includes(option.id)}
                    onSelect={() => state.handleToggle(mainPart, option.id)}
                  />
                ))}
              </div>
            )}

            {question.block === 'car' &&
              question.parts.map(part => {
                const row =
                  advisor.carRows[part.id as keyof typeof advisor.carRows];
                return (
                  <div key={part.id} className="ta-chip-row">
                    <p>
                      <b>{row.title}</b>
                      {row.hint}
                    </p>
                    <div className="ta-chip-row__options" role="radiogroup">
                      {renderChips(part)}
                    </div>
                  </div>
                );
              })}

            {question.block === 'priorities' && (
              <>
                <TaPrioritySlots
                  max={state.maxPriorities}
                  chosen={selected.flatMap(id => {
                    const option = mainPart.options.find(
                      item => item.id === id
                    );
                    if (!option || option.isUnsure) return [];
                    return [
                      {
                        id,
                        label: option.label,
                        hint: advisor.priorityHints[
                          id as keyof typeof advisor.priorityHints
                        ]
                      }
                    ];
                  })}
                />
                <div className="ta-chip-row__options">
                  {renderChips(mainPart, true)}
                </div>
              </>
            )}

            {question.block === 'budget' && (
              <>
                <TaBudgetRuler
                  selectedId={selected[0]}
                  onSelect={id => state.handleToggle(mainPart, id)}
                />
                <div>
                  {mainPart.options
                    .filter(option => option.isUnsure)
                    .map(option => (
                      <TaChipOption
                        key={option.id}
                        label={advisor.budgetNoSay}
                        isSoft
                        isSelected={selected.includes(option.id)}
                        onSelect={() => state.handleToggle(mainPart, option.id)}
                      />
                    ))}
                </div>
              </>
            )}

            {state.said.length > 0 && <TaSaid items={state.said} />}

            <footer className="ta-qfoot">
              <button type="button" className="ta-text-button">
                {isFirst ? advisor.home : advisor.back}
              </button>
              <button
                type="button"
                className="ta-btn ta-btn--primary"
                disabled={!state.canContinue}
              >
                {isLast ? advisor.toProfile : advisor.next}
              </button>
            </footer>
          </div>

          <div className="ta-panel__side">
            <TaRadar
              mode="scan"
              carCode={copy.visual.cycle.code}
              carLabel={copy.visual.cycleScan}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
