import { Eye, EyeOff, MessageCircle } from 'lucide-react';
import type { CSSProperties } from 'react';

import type {
  WorkCanvasCopy,
  WorkCollaborator
} from '@/content/work-canvas.types';

type WorkTopBarProps = {
  copy: WorkCanvasCopy;
  collaborators: readonly WorkCollaborator[];
  seenCount: number;
  total: number;
  isCollabOn: boolean;
  onToggleCollab: () => void;
  // Abre el cursor chat para hablar con Ana y Leo (también con «/»)
  onChat: () => void;
};

// Largo del anillo de «vistos» (circunferencia de radio 9)
const RING = 56.55;

// Barra superior del archivo. El logo y la píldora del menú del sitio flotan
// encima (son los de siempre); esta barra pone a la derecha quién está en el
// archivo y cuántos casos se han visto.
export function WorkTopBar({
  copy,
  collaborators,
  seenCount,
  total,
  isCollabOn,
  onToggleCollab,
  onChat
}: WorkTopBarProps) {
  return (
    <header className="wk-top" data-surface="light">
      <div className="wk-top__right">
        <div className="wk-top__avatars" aria-label={copy.collaboratorsLabel}>
          {collaborators.map(person => (
            <span
              key={person.id}
              className="wk-top__avatar"
              style={{ background: person.color }}
            >
              {person.initials}
              <i />
            </span>
          ))}
          <span className="wk-top__avatar wk-top__avatar--you">
            {copy.you}
            <i />
          </span>
        </div>
        <button
          type="button"
          className="wk-top__icon"
          aria-label={copy.tools.chat.name}
          aria-keyshortcuts={copy.tools.chat.key}
          title={`${copy.tools.chat.name} · ${copy.tools.chat.key}`}
          onClick={onChat}
        >
          <MessageCircle aria-hidden="true" />
        </button>
        <button
          type="button"
          className="wk-top__icon"
          aria-pressed={isCollabOn}
          aria-label={copy.toggleCollaborators}
          onClick={onToggleCollab}
        >
          {isCollabOn ? (
            <Eye aria-hidden="true" />
          ) : (
            <EyeOff aria-hidden="true" />
          )}
        </button>
        <div className="wk-top__progress" aria-live="polite">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle className="wk-top__ring-bg" cx="12" cy="12" r="9" />
            <circle
              className="wk-top__ring"
              cx="12"
              cy="12"
              r="9"
              style={
                {
                  strokeDashoffset: RING * (1 - seenCount / total)
                } as CSSProperties
              }
            />
          </svg>
          <span>
            <b>{seenCount}</b> / {String(total).padStart(2, '0')}{' '}
            {copy.seenLabel}
          </span>
        </div>
      </div>
    </header>
  );
}
