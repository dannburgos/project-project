'use client';

import type { QuboSystemComponents } from '@/content/qubo-story.types';
import { useQuboDsReplay } from '@/hooks/use-qubo-ds-replay';

type QuboDsFeedbackProps = {
  feedback: QuboSystemComponents['feedback'];
};

// Avisos: entran animados al aparecer la hoja; al tocar uno, entra de nuevo
export function QuboDsFeedback({ feedback }: QuboDsFeedbackProps) {
  const { getPlay, handleReplay } = useQuboDsReplay();
  const { toast, banner, modal, sheet } = feedback;
  const replayLabel = (name: string) =>
    feedback.replayLabel.replace('{name}', name);

  return (
    <ul className="qb-ds-feedback">
      <li className="qb-ds-feedback__item">
        <span className="qb-ds-field__caption">{toast.caption}</span>
        <button
          type="button"
          className="qb-ds-feedback__stage"
          aria-label={replayLabel(toast.caption)}
          onClick={() => handleReplay('toast')}
        >
          <span
            key={getPlay('toast')}
            data-replay={getPlay('toast') > 0 || undefined}
            className="qb-ds-toast"
          >
            {toast.text}
          </span>
        </button>
      </li>
      <li className="qb-ds-feedback__item">
        <span className="qb-ds-field__caption">{banner.caption}</span>
        <button
          type="button"
          className="qb-ds-feedback__stage"
          aria-label={replayLabel(banner.caption)}
          onClick={() => handleReplay('banner')}
        >
          <span
            key={getPlay('banner')}
            data-replay={getPlay('banner') > 0 || undefined}
            className="qb-ds-banner"
          >
            <span>{banner.text}</span>
            <span className="qb-ds-banner__action">{banner.action}</span>
          </span>
        </button>
      </li>
      <li className="qb-ds-feedback__item">
        <span className="qb-ds-field__caption">{modal.caption}</span>
        <button
          type="button"
          className="qb-ds-feedback__stage"
          aria-label={replayLabel(modal.caption)}
          onClick={() => handleReplay('modal')}
        >
          <span
            key={getPlay('modal')}
            data-replay={getPlay('modal') > 0 || undefined}
            className="qb-ds-dialog"
          >
            <span className="qb-ds-dialog__title">{modal.title}</span>
            <span className="qb-ds__muted">{modal.text}</span>
            <span className="qb-ds-dialog__actions">
              <span className="qb-ds-mini qb-ds-mini--ghost">
                {modal.dismiss}
              </span>
              <span className="qb-ds-mini">{modal.confirm}</span>
            </span>
          </span>
        </button>
      </li>
      <li className="qb-ds-feedback__item">
        <span className="qb-ds-field__caption">{sheet.caption}</span>
        <button
          type="button"
          className="qb-ds-feedback__stage qb-ds-feedback__stage--sheet"
          aria-label={replayLabel(sheet.caption)}
          onClick={() => handleReplay('sheet')}
        >
          <span
            key={getPlay('sheet')}
            data-replay={getPlay('sheet') > 0 || undefined}
            className="qb-ds-dialog qb-ds-dialog--sheet"
          >
            <span className="qb-ds-dialog__grip" aria-hidden="true" />
            <span className="qb-ds-dialog__title">{sheet.title}</span>
            <span className="qb-ds__muted">{sheet.text}</span>
            <span className="qb-ds-mini qb-ds-mini--wide">{sheet.action}</span>
          </span>
        </button>
      </li>
    </ul>
  );
}
