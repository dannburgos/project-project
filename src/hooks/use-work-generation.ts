'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { WorkBox, WorkCase } from '@/content/work-canvas.types';

export type WorkPhase = 'idle' | 'gen' | 'ready';
export type WorkButtonState = 'idle' | 'ready' | 'press' | 'load' | 'done';

type UseWorkGenerationOptions = {
  cases: readonly WorkCase[];
  promptVerb: string;
  // El frame visible de un caso (escritorio o celular)
  getFrame: (index: number) => HTMLElement | null;
  // Donde aterriza la miniatura que vuela al prompt
  getChipSlot: () => HTMLElement | null;
  panTo: (box: WorkBox) => Promise<void>;
  zoomInto: (box: WorkBox) => Promise<void>;
  onGenerating?: (index: number) => void;
  onReady?: (index: number, isFirstTime: boolean) => void;
};

const COLUMNS = 16;
const ROWS = 12;

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// El texto completo del prompt de un caso, en tres partes: el verbo, el caso
// (resaltado) y lo que hace
export const getPromptParts = (verb: string, item: WorkCase) =>
  [
    { text: `${verb} `, isMark: false },
    { text: `${item.number} · ${item.name}`, isMark: true },
    { text: `: ${item.brief}`, isMark: false }
  ] as const;

// Generación de un caso, como si se le pidiera a una IA dentro de Figma: la
// miniatura del frame vuela al prompt, el prompt se escribe solo, el botón se
// presiona y se carga, el borrador en gris del frame se disuelve en píxeles
// y el panel se llena de specs. Un segundo clic al mismo frame salta la
// animación; cuando está listo, abre el caso.
export function useWorkGeneration({
  cases,
  promptVerb,
  getFrame,
  getChipSlot,
  panTo,
  zoomInto,
  onGenerating,
  onReady
}: UseWorkGenerationOptions) {
  const router = useRouter();
  const [selected, setSelected] = useState<number | null>(null);
  const [phase, setPhase] = useState<WorkPhase>('idle');
  const [button, setButton] = useState<WorkButtonState>('idle');
  const [progress, setProgress] = useState(0);
  const [typed, setTyped] = useState(0);
  const [hasChip, setHasChip] = useState(false);
  const [seen, setSeen] = useState<readonly number[]>([]);
  const [isOpening, setIsOpening] = useState(false);

  const runId = useRef(0);
  const isFast = useRef(false);
  const pending = useRef(new Set<{ id: number; resolve: () => void }>());
  const flight = useRef<Animation | null>(null);
  const jitter = useRef(
    cases.map(() => Array.from({ length: COLUMNS }, () => Math.random()))
  );
  const seenRef = useRef<readonly number[]>([]);
  const selectedRef = useRef<number | null>(null);

  useEffect(() => {
    seenRef.current = seen;
    selectedRef.current = selected;
  }, [seen, selected]);

  const speed = isReducedMotion() ? 0.25 : 1;

  const sleep = useCallback(
    (ms: number) => {
      if (isFast.current || ms <= 0) return Promise.resolve();
      return new Promise<void>(resolve => {
        const entry = {
          id: window.setTimeout(() => {
            pending.current.delete(entry);
            resolve();
          }, ms * speed),
          resolve
        };
        pending.current.add(entry);
      });
    },
    [speed]
  );

  const flush = useCallback(() => {
    pending.current.forEach(entry => {
      window.clearTimeout(entry.id);
      entry.resolve();
    });
    pending.current.clear();
  }, []);

  const tween = useCallback(
    (duration: number, onStep: (k: number) => void, id: number) =>
      new Promise<void>(resolve => {
        if (duration <= 0 || isFast.current) {
          onStep(1);
          resolve();
          return;
        }
        const start = performance.now();
        const step = (now: number) => {
          if (id !== runId.current) {
            resolve();
            return;
          }
          if (isFast.current) {
            onStep(1);
            resolve();
            return;
          }
          const k = Math.min(1, (now - start) / (duration * speed));
          onStep(k);
          if (k < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      }),
    [speed]
  );

  // Disuelve el borrador del frame en escalones de píxeles, con una línea de
  // escaneo y destellos donde va el corte
  const paintReveal = useCallback(
    (index: number, k: number) => {
      const frame = getFrame(index);
      const draft = frame?.querySelector<HTMLElement>('.wk-frame__draft');
      const scan = frame?.querySelector<HTMLElement>('.wk-frame__scan');
      if (!frame || !draft || !scan) return;
      const points = ['0% 100%'];
      let sum = 0;
      for (let column = 0; column < COLUMNS; column++) {
        let y = (k * 1.25 - 0.12 - jitter.current[index][column] * 0.14) * 100;
        y = Math.min(
          100,
          Math.max(0, Math.round(y / (100 / ROWS)) * (100 / ROWS))
        );
        if (k >= 1) y = 100;
        if (k <= 0) y = 0;
        sum += y;
        const x0 = ((column / COLUMNS) * 100).toFixed(2);
        const x1 = (((column + 1) / COLUMNS) * 100).toFixed(2);
        points.push(`${x0}% ${y}%`, `${x1}% ${y}%`);
      }
      points.push('100% 100%');
      draft.style.clipPath = `polygon(${points.join(',')})`;
      const average = sum / COLUMNS;
      scan.style.top = `${average}%`;
      const pixels = frame.querySelectorAll<HTMLElement>('.wk-frame__px');
      const isActive = k > 0 && k < 1 && !isReducedMotion();
      pixels.forEach(pixel => {
        if (!isActive || Math.random() < 0.3) {
          pixel.style.opacity = '0';
          return;
        }
        pixel.style.opacity = (0.3 + Math.random() * 0.6).toFixed(2);
        pixel.style.left = `${Math.random() * 95}%`;
        pixel.style.top = `${Math.min(97, Math.max(0, average + (Math.random() * 16 - 8)))}%`;
      });
    },
    [getFrame]
  );

  const resetReveal = useCallback(
    (index: number) => {
      const frame = getFrame(index);
      const draft = frame?.querySelector<HTMLElement>('.wk-frame__draft');
      if (draft) draft.style.clipPath = '';
      frame
        ?.querySelectorAll<HTMLElement>('.wk-frame__px')
        .forEach(pixel => (pixel.style.opacity = '0'));
    },
    [getFrame]
  );

  // La miniatura del frame vuela en arco hasta el prompt
  const flyChip = useCallback(
    (index: number) =>
      new Promise<void>(resolve => {
        const frame = getFrame(index);
        const art = frame?.querySelector<HTMLElement>(
          '.wk-frame__fb > .wk-art'
        );
        const slot = getChipSlot();
        if (!frame || !art || !slot || isFast.current || isReducedMotion()) {
          resolve();
          return;
        }
        const from = art.getBoundingClientRect();
        const to = slot.getBoundingClientRect();
        const width = Math.min(from.width, 220);
        const height = width * (from.height / from.width);
        const ghost = document.createElement('div');
        ghost.className = 'wk-ghost';
        ghost.appendChild(art.cloneNode(true));
        const startX = from.left + (from.width - width) / 2;
        const startY = from.top + (from.height - height) / 2;
        Object.assign(ghost.style, {
          left: `${startX}px`,
          top: `${startY}px`,
          width: `${width}px`,
          height: `${height}px`
        });
        document.body.appendChild(ghost);
        const endX = to.left + 3 - startX;
        const endY = to.top + (to.height - 20) / 2 - startY;
        const scale = 30 / width;
        flight.current = ghost.animate(
          [
            { transform: 'translate(0, 0) scale(1)', opacity: 0.95 },
            {
              transform: `translate(${endX * 0.5}px, ${Math.min(endY, 0) - 120}px) scale(${(1 + scale) / 2}) rotate(-6deg)`,
              opacity: 1,
              offset: 0.5
            },
            {
              transform: `translate(${endX}px, ${endY}px) scale(${scale})`,
              opacity: 0.9
            }
          ],
          {
            duration: 620 * speed,
            easing: 'cubic-bezier(.55,0,.25,1)',
            fill: 'forwards'
          }
        );
        const done = () => {
          ghost.remove();
          flight.current = null;
          resolve();
        };
        flight.current.onfinish = done;
        flight.current.oncancel = done;
      }),
    [getFrame, getChipSlot, speed]
  );

  const generate = useCallback(
    async (index: number, isInstant: boolean) => {
      const id = ++runId.current;
      isFast.current = isInstant;
      flush();
      flight.current?.cancel();
      const item = cases[index];
      const wasSeen = seenRef.current.includes(index);
      const previous = selectedRef.current;
      if (
        previous !== null &&
        previous !== index &&
        !seenRef.current.includes(previous)
      ) {
        resetReveal(previous);
      }
      selectedRef.current = index;
      setSelected(index);
      setPhase('gen');
      setButton('idle');
      setProgress(0);
      setTyped(0);
      setHasChip(false);
      if (!wasSeen) paintReveal(index, 0);
      onGenerating?.(index);

      await flyChip(index);
      if (id !== runId.current) return;
      setHasChip(true);
      await sleep(120);
      if (id !== runId.current) return;

      const total = getPromptParts(promptVerb, item).reduce(
        (sum, part) => sum + part.text.length,
        0
      );
      for (let count = 1; count <= total; count++) {
        if (id !== runId.current) return;
        if (isFast.current) {
          setTyped(total);
          break;
        }
        setTyped(count);
        await sleep(15);
      }
      if (id !== runId.current) return;

      setButton('ready');
      await sleep(380);
      if (id !== runId.current) return;
      setButton('press');
      await sleep(180);
      if (id !== runId.current) return;
      setButton('load');

      await tween(
        wasSeen ? 0 : 1700,
        k => {
          if (!wasSeen) paintReveal(index, k);
          setProgress(k);
        },
        id
      );
      if (id !== runId.current) return;

      if (!wasSeen) paintReveal(index, 1);
      setProgress(1);
      setButton('done');
      setPhase('ready');
      if (!wasSeen) setSeen(previous => [...previous, index]);
      onReady?.(index, !wasSeen && !isInstant);
    },
    [
      cases,
      flush,
      flyChip,
      onGenerating,
      onReady,
      paintReveal,
      promptVerb,
      resetReveal,
      sleep,
      tween
    ]
  );

  const open = useCallback(
    async (index: number) => {
      if (isOpening) return;
      setIsOpening(true);
      await zoomInto(cases[index].frame);
      router.push(`/work/${cases[index].slug}`);
    },
    [cases, isOpening, router, zoomInto]
  );

  const select = useCallback(
    (index: number) => {
      if (selected === index && phase === 'gen') {
        isFast.current = true;
        flush();
        flight.current?.finish();
        return;
      }
      if (selected === index && phase === 'ready') {
        void open(index);
        return;
      }
      void panTo(cases[index].frame);
      void generate(index, seen.includes(index));
    },
    [cases, flush, generate, open, panTo, phase, seen, selected]
  );

  const cancel = useCallback(() => {
    runId.current++;
    flush();
    flight.current?.cancel();
    if (selected !== null && !seen.includes(selected)) resetReveal(selected);
    setSelected(null);
    setPhase('idle');
    setButton('idle');
    setProgress(0);
    setTyped(0);
    setHasChip(false);
  }, [flush, resetReveal, seen, selected]);

  // Si la página se va, las animaciones pendientes se cortan
  useEffect(
    () => () => {
      runId.current++;
      flush();
    },
    [flush]
  );

  return {
    selected,
    phase,
    button,
    progress,
    typed,
    hasChip,
    seen,
    isOpening,
    select,
    cancel,
    open
  };
}
