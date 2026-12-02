'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject
} from 'react';

import type {
  WorkBox,
  WorkCase,
  WorkCollaborator
} from '@/content/work-canvas.types';

export type WorkPin = { id: number; x: number; y: number; text?: string };
export type WorkGap = {
  id: string;
  side: 'h' | 'v';
  x: number;
  y: number;
  length: number;
};
export type WorkPeer = { frame: number; collaborator: number } | null;

// Un frame que no es caso (como «Sobre mí») y que Ana y Leo también visitan
export type WorkPresenceStop = {
  frame: WorkBox;
  comments: readonly [string, string];
};

type UseWorkPresenceOptions = {
  vpRef: RefObject<HTMLDivElement | null>;
  cases: readonly WorkCase[];
  // Frames extra que visitan además de los casos
  extraStops?: readonly WorkPresenceStop[];
  collaborators: readonly WorkCollaborator[];
  hidden: readonly number[];
  isBusy: boolean;
  toWorld: (clientX: number, clientY: number) => { x: number; y: number };
};

const isReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lo que hace sentir el lienzo como un archivo compartido: el cursor en cruz
// con las coordenadas del mundo, los cursores de Ana y Leo que pasean y
// comentan, los pines de comentario y las distancias entre frames con Alt.
export function useWorkPresence({
  vpRef,
  cases,
  extraStops = [],
  collaborators,
  hidden,
  isBusy,
  toWorld
}: UseWorkPresenceOptions) {
  const crossRef = useRef<HTMLDivElement>(null);
  const cursorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hot, setHot] = useState<number | null>(null);
  const [isCollabOn, setIsCollabOn] = useState(true);
  const [bubbles, setBubbles] = useState<readonly (string | null)[]>(
    collaborators.map(() => null)
  );
  const [typing, setTyping] = useState<readonly boolean[]>(
    collaborators.map(() => false)
  );
  const [peer, setPeer] = useState<WorkPeer>(null);
  const [pins, setPins] = useState<readonly WorkPin[]>([]);
  const [gaps, setGaps] = useState<readonly WorkGap[]>([]);
  const timers = useRef<number[]>([]);
  const busyRef = useRef(isBusy);
  const hiddenRef = useRef(hidden);
  const collabRef = useRef(isCollabOn);

  useEffect(() => {
    busyRef.current = isBusy;
    hiddenRef.current = hidden;
    collabRef.current = isCollabOn;
  }, [isBusy, hidden, isCollabOn]);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  // Lleva el cursor de un colaborador a un punto de un frame (en fracciones)
  const moveToBox = useCallback(
    (collaborator: number, box: WorkBox, fx: number, fy: number) => {
      const element = cursorRefs.current[collaborator];
      if (!element) return;
      element.style.transform = `translate(${box.x + box.w * fx}px, ${box.y + box.h * fy}px)`;
    },
    []
  );

  const moveTo = useCallback(
    (collaborator: number, frame: number, fx: number, fy: number) =>
      moveToBox(collaborator, cases[frame].frame, fx, fy),
    [cases, moveToBox]
  );

  // Un colaborador escribe (puntos) y luego muestra su mensaje
  const say = useCallback(
    (collaborator: number, text: string, frame?: number, isTyping = true) => {
      if (!collabRef.current) return;
      if (frame !== undefined) {
        moveTo(
          collaborator,
          frame,
          collaborator ? 0.82 : 0.18,
          collaborator ? 0.8 : 0.3
        );
      }
      const show = () => {
        setTyping(previous =>
          previous.map((value, i) => (i === collaborator ? false : value))
        );
        setBubbles(previous =>
          previous.map((value, i) => (i === collaborator ? text : value))
        );
        later(
          () =>
            setBubbles(previous =>
              previous.map((value, i) => (i === collaborator ? null : value))
            ),
          2400
        );
      };
      if (isTyping && !isReducedMotion()) {
        setTyping(previous =>
          previous.map((value, i) => (i === collaborator ? true : value))
        );
        later(show, 800);
      } else show();
    },
    [later, moveTo]
  );

  // Ana se acerca a mirar el frame que se está generando
  const watch = useCallback(
    (frame: number, watchingText: string) => {
      if (!collabRef.current) return;
      setPeer({ frame, collaborator: 0 });
      say(0, watchingText, frame, false);
      later(() => moveTo(1, frame, 0.86, 0.86), 250);
    },
    [later, moveTo, say]
  );

  const clearPeer = useCallback(() => setPeer(null), []);

  // Cada tanto, Ana y Leo se mueven a otro frame y a veces invitan a verlo.
  // No visitan los casos en proceso (aún no hay qué ver) ni los ocultos; sí
  // los frames extra, como «Sobre mí».
  useEffect(() => {
    // En pantallas táctiles no hay cursores que simular
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const wander = () => {
      if (!collabRef.current || busyRef.current || document.hidden) return;
      const caseStops = cases
        .map((entry, index) => ({ entry, index }))
        .filter(
          ({ entry, index }) =>
            !entry.isInProgress && !hiddenRef.current.includes(index)
        )
        .map(({ index }) => index);
      const total = caseStops.length + extraStops.length;
      if (total === 0) return;
      collaborators.forEach((_, collaborator) => {
        const pick = Math.floor(Math.random() * total);
        const fx = 0.25 + Math.random() * 0.5;
        const fy = 0.3 + Math.random() * 0.5;
        const shouldSay = Math.random() < 0.32;

        // Un frame extra: solo pasan y, a veces, comentan
        if (pick >= caseStops.length) {
          const stop = extraStops[pick - caseStops.length];
          moveToBox(collaborator, stop.frame, fx, fy);
          if (shouldSay) {
            later(() => say(collaborator, stop.comments[collaborator]), 1900);
          }
          return;
        }

        const frame = caseStops[pick];
        moveTo(collaborator, frame, fx, fy);
        if (Math.random() < 0.3) {
          later(() => {
            setPeer({ frame, collaborator });
            later(
              () =>
                setPeer(current => (current?.frame === frame ? null : current)),
              2200
            );
          }, 1700);
        }
        if (shouldSay) {
          later(
            () => say(collaborator, cases[frame].comments[collaborator]),
            1900
          );
        }
      });
    };
    const first = window.setTimeout(wander, 600);
    const interval = window.setInterval(wander, 3600);
    const pendingTimers = timers.current;
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
      pendingTimers.forEach(timer => window.clearTimeout(timer));
    };
  }, [cases, extraStops, collaborators, later, moveTo, moveToBox, say]);

  // Tu cursor: una flecha naranja con «Tú» que sigue al mouse en todo el
  // archivo. Marca si está sobre el lienzo para que la mano la reemplace ahí.
  useEffect(() => {
    const vp = vpRef.current;
    const cursor = crossRef.current;
    const root = vp?.closest<HTMLElement>('.wk');
    if (!vp || !cursor || !root) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let frameId = 0;

    const handleMove = (event: PointerEvent) => {
      const { clientX, clientY } = event;
      const rootRect = root.getBoundingClientRect();
      const rect = vp.getBoundingClientRect();
      const isInside =
        clientX >= rootRect.left &&
        clientX <= rootRect.right &&
        clientY >= rootRect.top &&
        clientY <= rootRect.bottom;
      const isOverCanvas =
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom &&
        !(event.target as HTMLElement).closest('[data-wk-ui]');
      vp.style.setProperty('--mx', `${clientX - rect.left}px`);
      vp.style.setProperty('--my', `${clientY - rect.top}px`);
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        cursor.dataset.on = String(isInside);
        cursor.dataset.canvas = String(isOverCanvas);
        cursor.style.transform = `translate(${clientX}px, ${clientY}px)`;
      });
    };

    const handleLeave = () => {
      cursor.dataset.on = 'false';
    };

    window.addEventListener('pointermove', handleMove);
    document.documentElement.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
      cancelAnimationFrame(frameId);
    };
  }, [vpRef]);

  const addPin = useCallback(
    (clientX: number, clientY: number) => {
      const point = toWorld(clientX, clientY);
      setPins(previous => [
        ...previous.filter(pin => pin.text !== undefined),
        { id: Date.now(), x: point.x, y: point.y }
      ]);
    },
    [toWorld]
  );

  const commitPin = useCallback((id: number, text: string) => {
    setPins(previous =>
      previous.map(pin => (pin.id === id ? { ...pin, text } : pin))
    );
  }, []);

  const removePin = useCallback((id: number) => {
    setPins(previous => previous.filter(pin => pin.id !== id));
  }, []);

  // Distancias con Alt: la más corta a la derecha y abajo de cada frame
  const showGaps = useCallback(() => {
    const visible = cases.filter(
      (_, index) => !hiddenRef.current.includes(index)
    );
    const next: WorkGap[] = [];
    visible.forEach(a => {
      const A = a.frame;
      let right: { gap: number; y: number } | null = null;
      let below: { gap: number; x: number } | null = null;
      visible.forEach(b => {
        if (a === b) return;
        const B = b.frame;
        const overlapY = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
        const overlapX = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x);
        if (overlapY > 20 && B.x >= A.x + A.w) {
          const gap = B.x - (A.x + A.w);
          if (!right || gap < right.gap)
            right = { gap, y: Math.max(A.y, B.y) + overlapY / 2 };
        }
        if (overlapX > 20 && B.y >= A.y + A.h) {
          const gap = B.y - (A.y + A.h);
          if (!below || gap < below.gap)
            below = { gap, x: Math.max(A.x, B.x) + overlapX / 2 };
        }
      });
      const r = right as { gap: number; y: number } | null;
      const d = below as { gap: number; x: number } | null;
      if (r)
        next.push({
          id: `${a.slug}-h`,
          side: 'h',
          x: A.x + A.w,
          y: r.y,
          length: r.gap
        });
      if (d)
        next.push({
          id: `${a.slug}-v`,
          side: 'v',
          x: d.x,
          y: A.y + A.h,
          length: d.gap
        });
    });
    setGaps(next);
  }, [cases]);

  const hideGaps = useCallback(() => setGaps([]), []);

  return {
    crossRef,
    cursorRefs,
    hot,
    setHot,
    isCollabOn,
    setIsCollabOn,
    bubbles,
    typing,
    peer,
    watch,
    say,
    clearPeer,
    pins,
    addPin,
    commitPin,
    removePin,
    gaps,
    showGaps,
    hideGaps
  };
}
