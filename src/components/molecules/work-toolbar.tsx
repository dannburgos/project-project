import { Hand, MessageSquare, MousePointer2 } from 'lucide-react';

import type { WorkCanvasCopy } from '@/content/work-canvas.types';
import type { WorkTool } from '@/hooks/use-work-camera';
import { cn } from '@/lib/utils';

type WorkToolbarProps = {
  copy: WorkCanvasCopy['tools'];
  tool: WorkTool;
  onTool: (tool: WorkTool) => void;
  // Dentro de la barra de arriba: sin marco propio y con el nombre debajo
  isInline?: boolean;
};

const TOOLS = [
  { id: 'move', icon: MousePointer2 },
  { id: 'hand', icon: Hand },
  { id: 'comment', icon: MessageSquare }
] as const;

// Herramientas del archivo (mover, mano y comentar), en la barra flotante de
// arriba junto al zoom. Al pasar aparece su nombre con el atajo.
export function WorkToolbar({
  copy,
  tool,
  onTool,
  isInline = false
}: WorkToolbarProps) {
  return (
    <div
      className={cn('wk-toolbar', isInline && 'wk-toolbar--inline')}
      role="toolbar"
      aria-label={copy.label}
    >
      {TOOLS.map(({ id, icon: Icon }) => {
        const entry = copy[id];
        return (
          <button
            key={id}
            type="button"
            className={cn(
              'wk-toolbar__button',
              tool === id && 'wk-toolbar__button--on'
            )}
            aria-label={entry.name}
            aria-pressed={tool === id}
            aria-keyshortcuts={entry.key}
            onClick={() => onTool(id)}
          >
            <Icon aria-hidden="true" />
            <span className="wk-toolbar__tip">
              {entry.name}
              {entry.key && <kbd>{entry.key}</kbd>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
