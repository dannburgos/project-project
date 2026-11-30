'use client';

import { useEffect, useRef } from 'react';

import type { WorkTool } from '@/hooks/use-work-camera';
import type { WorkPhase } from '@/hooks/use-work-generation';

type UseWorkShortcutsOptions = {
  phase: WorkPhase;
  onTool: (tool: WorkTool) => void;
  onSpaceHand: (isOn: boolean) => void;
  onFit: () => void;
  onZoom: (factor: number) => void;
  onCancel: () => void;
  onOpen: () => void;
  onGaps: (isOn: boolean) => void;
  // «/» abre el cursor chat
  onChat: () => void;
};

// Atajos de teclado del archivo, como en Figma: V mover, H mano, C comentar,
// 0 ajustar, + y - zoom, espacio para arrastrar, Alt para ver distancias,
// Esc para cancelar, Enter para abrir el caso generado y / para el chat
// pegado al cursor.
export function useWorkShortcuts(options: UseWorkShortcutsOptions) {
  const latest = useRef(options);

  useEffect(() => {
    latest.current = options;
  });

  useEffect(() => {
    const isTyping = () => document.activeElement?.tagName === 'INPUT';

    const handleKeyDown = (event: KeyboardEvent) => {
      const actions = latest.current;
      if (isTyping()) return;
      if (event.key === 'Escape') {
        actions.onCancel();
        return;
      }
      if (event.key === 'Alt') {
        event.preventDefault();
        actions.onGaps(true);
        return;
      }
      const isOnButton = document.activeElement instanceof HTMLButtonElement;
      if (event.code === 'Space' && !event.repeat && !isOnButton) {
        event.preventDefault();
        actions.onSpaceHand(true);
        return;
      }
      if (event.metaKey || event.ctrlKey) {
        if (event.key === '=' || event.key === '+') {
          event.preventDefault();
          actions.onZoom(1.2);
        }
        if (event.key === '-') {
          event.preventDefault();
          actions.onZoom(1 / 1.2);
        }
        return;
      }
      const key = event.key.toLowerCase();
      if (key === '/') {
        event.preventDefault();
        actions.onChat();
        return;
      }
      if (key === 'v') actions.onTool('move');
      else if (key === 'h') actions.onTool('hand');
      else if (key === 'c') actions.onTool('comment');
      else if (key === '0') actions.onFit();
      else if (key === '+' || key === '=') actions.onZoom(1.2);
      else if (key === '-') actions.onZoom(1 / 1.2);
      else if (key === 'enter' && actions.phase === 'ready' && !isOnButton) {
        event.preventDefault();
        actions.onOpen();
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'Alt') latest.current.onGaps(false);
      if (event.code === 'Space') latest.current.onSpaceHand(false);
    };

    const handleBlur = () => {
      latest.current.onGaps(false);
      latest.current.onSpaceHand(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);
}
