import type { CSSProperties } from 'react';

import { QuboIcon } from '@/components/atoms/qubo-icon';
import { QuboDsButtons } from '@/components/molecules/qubo-ds-buttons';
import { QuboDsFeedback } from '@/components/molecules/qubo-ds-feedback';
import { QuboDsNav } from '@/components/molecules/qubo-ds-nav';
import type { QuboSystemComponents } from '@/content/qubo-story.types';
import { cn } from '@/lib/utils';

type QuboDsComponentsProps = {
  components: QuboSystemComponents;
};

// Componentes de la app en modo oscuro: botones, campos, tarjetas,
// navegación, avisos y estados de pantalla
export function QuboDsComponents({ components }: QuboDsComponentsProps) {
  const { buttons, fields, cards, navigation, feedback, screens } = components;

  return (
    <div className="qb-ds">
      <section className="qb-ds__sheet" data-ds-id="buttons" data-qb-reveal>
        <h4 className="qb-ds__title">{buttons.title}</h4>
        <QuboDsButtons buttons={buttons} />
      </section>

      <section className="qb-ds__sheet" data-ds-id="fields" data-qb-reveal>
        <h4 className="qb-ds__title">{fields.title}</h4>
        <ul className="qb-ds-fields">
          {fields.samples.map((sample, index) => (
            <li
              key={sample.state}
              className="qb-ds-field"
              style={{ '--i': index } as CSSProperties}
            >
              <span className="qb-ds-field__caption">{sample.caption}</span>
              <span className="qb-ds-field__label">{fields.label}</span>
              <span
                className={cn(
                  'qb-ds-field__box',
                  sample.state === 'focus' && 'qb-ds-field__box--focus',
                  sample.state === 'error' && 'qb-ds-field__box--error',
                  !sample.value && 'qb-ds-field__box--empty'
                )}
              >
                {sample.value || fields.placeholder}
                {sample.state === 'focus' ? (
                  <span className="qb-ds-field__caret" aria-hidden="true" />
                ) : null}
              </span>
              <span
                className={cn(
                  'qb-ds-field__message',
                  sample.state === 'error' && 'qb-ds-field__message--error'
                )}
              >
                {sample.message}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="qb-ds__sheet qb-ds__sheet--tall"
        data-ds-id="cards"
        data-qb-reveal
      >
        <h4 className="qb-ds__title">{cards.title}</h4>
        <div className="qb-ds-cards">
          <div className="qb-ds-card" style={{ '--i': 0 } as CSSProperties}>
            <p className="qb-ds-card__label">{cards.pulse.label}</p>
            <p className="qb-ds-card__amount">{cards.pulse.amount}</p>
            <div
              className="qb-ds-card__bar"
              style={
                { '--progress': `${cards.pulse.progress}%` } as CSSProperties
              }
              aria-hidden="true"
            />
            <p className="qb-ds-card__note">{cards.pulse.note}</p>
          </div>
          <div className="qb-ds-card" style={{ '--i': 1 } as CSSProperties}>
            <span className="qb-ds-tag">{cards.offer.tag}</span>
            <dl className="qb-ds-card__rows">
              {cards.offer.rows.map(row => (
                <div key={row.label} className="qb-ds-card__row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="qb-ds-card__note">{cards.offer.note}</p>
          </div>
          <div
            className="qb-ds-card qb-ds-card--row"
            style={{ '--i': 2 } as CSSProperties}
          >
            <QuboIcon id="qr" className="qb-ds-card__icon" />
            <span className="qb-ds-card__text">
              <span>{cards.sale.title}</span>
              <span className="qb-ds__muted">{cards.sale.date}</span>
            </span>
            <span className="qb-ds-card__side">
              <span className="qb-ds-card__plus">{cards.sale.amount}</span>
              <span className="qb-ds-tag">{cards.sale.tag}</span>
            </span>
          </div>
        </div>
      </section>

      <section className="qb-ds__sheet" data-ds-id="navigation" data-qb-reveal>
        <h4 className="qb-ds__title">{navigation.title}</h4>
        <QuboDsNav navigation={navigation} />
      </section>

      <section className="qb-ds__sheet" data-ds-id="feedback" data-qb-reveal>
        <h4 className="qb-ds__title">{feedback.title}</h4>
        <QuboDsFeedback feedback={feedback} />
      </section>

      <section
        className="qb-ds__sheet qb-ds__sheet--full"
        data-ds-id="screens"
        data-qb-reveal
      >
        <h4 className="qb-ds__title">{screens.title}</h4>
        <ul className="qb-ds-screens">
          {screens.states.map((screen, index) => (
            <li
              key={screen.caption}
              className="qb-ds-screens__item"
              style={{ '--i': index } as CSSProperties}
            >
              <span className="qb-ds-field__caption">{screen.caption}</span>
              <span className="qb-ds-screen">
                <span
                  className={cn(
                    'qb-ds-screen__mark',
                    index === 1 && 'qb-ds-screen__mark--loading',
                    index === 2 && 'qb-ds-screen__mark--error'
                  )}
                  aria-hidden="true"
                />
                <span className="qb-ds-dialog__title">{screen.title}</span>
                <span className="qb-ds__muted">{screen.text}</span>
                {screen.action ? (
                  <span className="qb-ds-mini">{screen.action}</span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
