import { Hand, MessageSquare, MousePointer2 } from 'lucide-react';

import type { WorkCanvasCopy } from '@/content/work-canvas.types';
import type { WorkTool } from '@/hooks/use-work-camera';
import { cn } from '@/lib/utils';

type WorkToolbarProps = {
  copy: WorkCanvasCopy['tools'];
  tool: WorkTool;
  onTool: (tool: WorkTool) => void;
};

const TOOLS = [
  { id: 'move', icon: MousePointer2 },
  { id: 'hand', icon: Hand },
  { id: 'comment', icon: MessageSquare }
] as const;

// Herramientas del archivo junto al prompt, abajo, como en Figma: mover,
// mano y comentar. Al pasar aparece su nombre con el atajo.
export function WorkToolbar({ copy, tool, onTool }: WorkToolbarProps) {
  return (
    <div className="wk-toolbar" role="toolbar" aria-label={copy.label}>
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
