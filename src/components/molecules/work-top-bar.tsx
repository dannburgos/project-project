import { Eye, EyeOff } from 'lucide-react';
import type { ReactNode } from 'react';

import type {
  WorkCanvasCopy,
  WorkCollaborator
} from '@/content/work-canvas.types';

type WorkTopBarProps = {
  copy: WorkCanvasCopy;
  collaborators: readonly WorkCollaborator[];
  isCollabOn: boolean;
  onToggleCollab: () => void;
  // La barra de zoom, herramientas y Compartir
  actions: ReactNode;
};

// Barra superior del archivo. El logo y la píldora del menú del sitio flotan
// encima (son los de siempre); esta barra pone a la derecha quién está en el
// archivo y la barra de zoom, herramientas y Compartir.
export function WorkTopBar({
  copy,
  collaborators,
  isCollabOn,
  onToggleCollab,
  actions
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
        {actions}
      </div>
    </header>
  );
}
