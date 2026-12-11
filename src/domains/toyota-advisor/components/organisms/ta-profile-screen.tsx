import { cn } from '@/lib/utils';
import { toyotaAdvisorMessages as copy } from '../../messages';
import { TOYOTA_QUESTION_PARTS } from '../../toyota-questions';
import { buildProfileRows } from '../../toyota-view.util';
import type { ToyotaAnswers } from '../../types/toyota-advisor.types';
import { TaChipOption } from '../atoms/ta-chip-option';
import { getFrameId } from '../molecules/ta-board-frame';
import { TaRadar } from '../molecules/ta-radar';
import { TaSiteHeader } from '../molecules/ta-site-header';

type TaProfileScreenProps = {
  answers: ToyotaAnswers;
  // Al cambiar el presupuesto: las respuestas como quedarían si se guarda
  editedAnswers?: ToyotaAnswers;
};

// Tu perfil antes de ver resultados: la lectura del sistema marcada como
// interpretación y cada respuesta con cómo cuenta. Al cambiar el
// presupuesto, la fila se abre ahí mismo
export function TaProfileScreen({
  answers,
  editedAnswers
}: TaProfileScreenProps) {
  const text = copy.profile;
  const isEditing = editedAnswers !== undefined;
  const rows = buildProfileRows(answers);
  const budgetOptions = (
    TOYOTA_QUESTION_PARTS.find(part => part.id === 'budget')?.options ?? []
  ).filter(option => !option.isUnsure);

  return (
    <div className="ta-screen">
      <TaSiteHeader />
      <section className="ta-msec">
        <div className="ta-panel">
          <div className="ta-panel__main">
            <span className="ta-eyebrow ta-eyebrow--soft">{text.eyebrow}</span>
            <h2 className="ta-ask-title ta-ask-title--large">
              {text.title}
              <span className="ta-ask-title__help">{text.lead}</span>
            </h2>

            {!isEditing && (
              <div className="ta-interp">
                <div className="ta-interp__head">
                  <span className="ta-note">{text.summaryLabel}</span>
                  <span className="ta-ai">{text.interpretation}</span>
                </div>
                <p className="ta-interp__text">{text.summary}</p>
              </div>
            )}

            <dl className="ta-profile">
              {rows.map(row =>
                isEditing && row.block === 'budget' ? (
                  <div key={row.block} className="ta-profile__edit">
                    <dt>{row.label}</dt>
                    <dd className="ta-chip-row__options">
                      {budgetOptions.map(option => (
                        <TaChipOption
                          key={option.id}
                          label={option.shortLabel ?? option.label}
                          isSelected={editedAnswers.budget?.[0] === option.id}
                        />
                      ))}
                    </dd>
                    <div className="ta-profile__edit-actions">
                      <button type="button" className="ta-text-button">
                        {text.cancel}
                      </button>
                      <button type="button" className="ta-btn ta-btn--primary">
                        {text.save}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    key={row.block}
                    className={cn(
                      'ta-profile__row',
                      isEditing && 'ta-profile__row--idle'
                    )}
                  >
                    <dt>{row.label}</dt>
                    <dd>
                      {row.value}
                      {!isEditing && <small>{row.note}</small>}
                    </dd>
                    <button type="button" className="ta-text-button">
                      {text.change}
                    </button>
                  </div>
                )
              )}
            </dl>

            <footer className={cn('ta-qfoot', isEditing && 'ta-qfoot--idle')}>
              <button type="button" className="ta-text-button">
                {text.back}
              </button>
              {isEditing ? (
                <button type="button" className="ta-btn ta-btn--outline">
                  {text.ctaIdle}
                </button>
              ) : (
                <a
                  href={`#${getFrameId('09')}`}
                  className="ta-btn ta-btn--primary"
                >
                  {text.cta}
                </a>
              )}
            </footer>
          </div>

          <div className="ta-panel__side">
            <TaRadar
              mode={isEditing ? 'scan' : 'rest'}
              carCode={copy.visual.cycle.code}
              carLabel={copy.visual.cycleScan}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
