'use client';

import { useEffect, useRef, useState } from 'react';

// Cursor chat, como en Figma: con «/» se abre una burbuja pegada a tu
// cursor, lo que escribes va en ella y viaja con la flecha. Es efímero: con
// Enter el mensaje queda unos segundos y se desvanece; si dejas de escribir,
// también se va solo; Esc lo cierra de una vez.

export type WorkChatState = 'closed' | 'typing' | 'sent' | 'fading';

// Lo que dura a la vista un mensaje enviado
const SENT_MS = 4000;
// Sin escribir durante este tiempo, la burbuja se va sola
const IDLE_MS = 6000;
// Lo que tarda en desvanecerse
const FADE_MS = 400;
export const WORK_CHAT_MAX = 60;

type UseWorkCursorChatOptions = {
  // Al enviar un mensaje (para que alguien del archivo reaccione)
  onSend?: (text: string) => void;
};

export function useWorkCursorChat({ onSend }: UseWorkCursorChatOptions = {}) {
  const [state, setState] = useState<WorkChatState>('closed');
  const [text, setText] = useState('');
  const timer = useRef(0);

  const clearTimer = () => window.clearTimeout(timer.current);

  const fadeOut = () => {
    clearTimer();
    setState('fading');
    timer.current = window.setTimeout(() => {
      setState('closed');
      setText('');
    }, FADE_MS);
  };

  const close = () => {
    clearTimer();
    setState('closed');
    setText('');
  };

  const open = () => {
    clearTimer();
    setText('');
    setState('typing');
    timer.current = window.setTimeout(fadeOut, IDLE_MS);
  };

  const type = (value: string) => {
    setText(value.slice(0, WORK_CHAT_MAX));
    clearTimer();
    timer.current = window.setTimeout(fadeOut, IDLE_MS);
  };

  const send = () => {
    if (state !== 'typing') return;
    const message = text.trim();
    if (!message) {
      close();
      return;
    }
    clearTimer();
    setState('sent');
    onSend?.(message);
    timer.current = window.setTimeout(fadeOut, SENT_MS);
  };

  useEffect(() => () => clearTimer(), []);

  return { state, text, open, close, type, send };
}
