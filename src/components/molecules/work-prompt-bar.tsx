import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import type { CSSProperties } from 'react';

import { WorkFrameArt } from '@/components/atoms/work-frame-art';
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
  const label =
    button === 'load'
      ? `${copy.generating} ${Math.round(progress * 100)}%`
      : button === 'done'
        ? copy.done
        : copy.generate;

  return (
    <div
      className={cn('wk-prompt', isActive && 'wk-prompt--active', className)}
      data-wk-ui
    >
      <Sparkles className="wk-prompt__spark" aria-hidden="true" />
      <span className="wk-prompt__slot" data-chip-slot>
        {item && hasChip && (
          <span className="wk-prompt__chip">
            <span className="wk-prompt__thumb">
              <WorkFrameArt item={item} />
            </span>
            {item.number} · {item.name}
          </span>
        )}
      </span>
      <p className="wk-prompt__text" aria-live="polite">
        {item && typed > 0 ? (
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
      <span
        className={cn(
          'wk-prompt__button',
          button === 'idle' && 'wk-prompt__button--idle',
          button === 'ready' && 'wk-prompt__button--ready',
          button === 'press' && 'wk-prompt__button--press',
          button === 'load' && 'wk-prompt__button--load',
          button === 'done' && 'wk-prompt__button--done'
        )}
        style={{ '--k': progress } as CSSProperties}
        aria-hidden="true"
      >
        <span className="wk-prompt__fill" />
        <span className="wk-prompt__label">{label}</span>
        <span className="wk-prompt__arrow">
          {button === 'done' ? <Check /> : <ArrowUpRight />}
        </span>
      </span>
    </div>
  );
}
