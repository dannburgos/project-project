import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import type { CSSProperties } from 'react';

import { WorkCaseCover } from '@/components/atoms/work-hero';
import type { WorkCanvasCopy, WorkCase } from '@/content/work-canvas.types';
import type { WorkButtonState } from '@/hooks/use-work-generation';
import { getPromptParts } from '@/hooks/use-work-generation';
import { cn } from '@/lib/utils';

type WorkPromptBarProps = {
  copy: WorkCanvasCopy;
  item: WorkCase | null;
  typed: number;
  hasChip: boolean;
  button: WorkButtonState;
  progress: number;
  isActive: boolean;
  // Texto propio que se escribe en lugar del prompt de un caso (la cascada)
  overrideText?: string;
  // Con un caso ya generado, el botón dice «Ver caso» y lo abre
  onOpen?: () => void;
  // Un clic en el texto sugiere otro caso al azar
  onSuggest?: () => void;
  className?: string;
};

// La barra de prompt: la miniatura del caso como chip, el prompt que se
// escribe solo con el caso resaltado y el botón Generar, que respira cuando
// está listo, se presiona, se llena mientras genera y termina en verde.
export function WorkPromptBar({
  copy,
  item,
  typed,
  hasChip,
  button,
  progress,
  isActive,
  overrideText,
  onOpen,
  onSuggest,
  className
}: WorkPromptBarProps) {
  // Cada parte del prompt sabe dónde empieza para cortar lo ya escrito
  const parts = (item ? getPromptParts(copy.promptVerb, item) : []).map(
    (part, index, all) => {
      const start = all
        .slice(0, index)
        .reduce((total, previous) => total + previous.text.length, 0);
      return {
        ...part,
        visible: part.text.slice(0, Math.max(0, typed - start))
      };
    }
  );
  // Un caso ya generado (no la cascada de entrada) se puede abrir desde aquí
  const canOpen = button === 'done' && !overrideText && Boolean(item && onOpen);
  const label =
    button === 'load'
      ? copy.generating
      : canOpen
        ? copy.viewCase
        : button === 'done'
          ? copy.done
          : copy.generate;
  const buttonClass = cn(
    'wk-prompt__button',
    button === 'idle' && 'wk-prompt__button--idle',
    button === 'ready' && 'wk-prompt__button--ready',
    button === 'press' && 'wk-prompt__button--press',
    button === 'load' && 'wk-prompt__button--load',
    button === 'done' && 'wk-prompt__button--done',
    canOpen && 'wk-prompt__button--open'
  );
  const buttonContent = (
    <>
      <span className="wk-prompt__fill" />
      <span className="wk-prompt__label">
        {label}
        {button === 'load' && (
          // El porcentaje ocupa siempre lo mismo: el botón no tiembla
          <span className="wk-prompt__percent">
            {Math.round(progress * 100)}%
          </span>
        )}
      </span>
      <span className="wk-prompt__arrow">
        {button === 'done' && !canOpen ? <Check /> : <ArrowUpRight />}
      </span>
    </>
  );

  return (
    <div
      className={cn('wk-prompt', isActive && 'wk-prompt--active', className)}
      data-wk-ui
    >
      <Sparkles className="wk-prompt__spark" aria-hidden="true" />
      <span className="wk-prompt__slot" data-chip-slot>
        {item && (
          // Mientras la miniatura vuela, el chip ya ocupa su lugar (oculto)
          // para que ella aterrice justo encima
          <span
            className={cn(
              'wk-prompt__chip',
              !hasChip && 'wk-prompt__chip--pending'
            )}
          >
            <span
              className={cn(
                'wk-prompt__thumb',
                item.kind === 'app' && 'wk-prompt__thumb--phone'
              )}
              data-chip-thumb
            >
              <WorkCaseCover item={item} />
            </span>
          </span>
        )}
      </span>
      <p className="wk-prompt__text" aria-live="polite">
        {/* El texto entero es un botón: cada clic sugiere otro caso al azar */}
        {onSuggest && !overrideText && (
          <button
            type="button"
            className="wk-prompt__suggest"
            aria-label={copy.suggestCase}
            onClick={onSuggest}
          />
        )}
        {overrideText && typed > 0 ? (
          <>
            <span>{overrideText.slice(0, typed)}</span>
            <span className="wk-prompt__caret" />
          </>
        ) : item && typed > 0 ? (
          <>
            {parts.map(part => {
              if (!part.visible) return null;
              return part.isMark ? (
                <mark key={part.text}>{part.visible}</mark>
              ) : (
                <span key={part.text}>{part.visible}</span>
              );
            })}
            <span className="wk-prompt__caret" />
          </>
        ) : (
          <span className="wk-prompt__placeholder">
            {copy.promptPlaceholder}
          </span>
        )}
      </p>
      {canOpen ? (
        <button
          type="button"
          className={buttonClass}
          style={{ '--k': progress } as CSSProperties}
          onClick={onOpen}
        >
          {buttonContent}
        </button>
      ) : (
        <span
          className={buttonClass}
          style={{ '--k': progress } as CSSProperties}
          aria-hidden="true"
        >
          {buttonContent}
        </span>
      )}
    </div>
  );
}
