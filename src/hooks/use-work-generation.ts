'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

import {
  playOpenTransition,
  releaseOpenTransition
} from '@/lib/work-open-transition';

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
  // Al elegir un caso, la cámara se acerca a su frame
  focusOn: (box: WorkBox) => Promise<void>;
  zoomInto: (box: WorkBox) => Promise<void>;
  onGenerating?: (index: number) => void;
  onReady?: (index: number, isFirstTime: boolean) => void;
  // Justo antes de abrir un caso (para recordar la cámara)
  onBeforeOpen?: (index: number) => void;
  // Casos ya vistos en esta visita, si se vuelve de uno
  initialSeen?: readonly number[];
  // Casos con la portada ya revelada (la cascada de entrada ya pasó)
  initialRevealed?: readonly number[];
};

// Cascada de entrada: cuánto tarda cada frame y cada cuánto arranca el
// siguiente
// Parte del revelado que recorre las capas y desde dónde empieza a pintar
const LAYERS_SHARE = 0.55;
const PAINT_FROM = 0.4;

const CASCADE_FRAME_MS = 620;
const CASCADE_STAGGER_MS = 110;

const COLUMNS = 16;
const ROWS = 12;

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// El texto completo del prompt de un caso, en tres partes: el verbo, el caso
// (resaltado) y lo que hace
// Lo que tarda cada letra del prompt al escribirse tras un clic
const TYPE_MS = 28;

// El vuelo de la miniatura al prompt: duración y pasos de la curva
const FLIGHT_MS = 720;
const FLIGHT_STEPS = 24;

export const getPromptParts = (verb: string, item: WorkCase) =>
  [
    { text: `${verb} `, isMark: false },
    { text: item.name, isMark: true }
  ] as const;

// Generación de un caso, como si se le pidiera a una IA dentro de Figma: la
// miniatura del frame vuela al prompt, el prompt se escribe solo, el botón se
// presiona y se carga, el borrador en gris del frame se disuelve en píxeles
// y la cámara se acerca al frame mientras entra su ficha. Un segundo clic al
// mismo frame salta la animación; cuando está listo, abre el caso.
export function useWorkGeneration({
  cases,
  promptVerb,
  getFrame,
  getChipSlot,
  focusOn,
  zoomInto,
  onGenerating,
  onReady,
  onBeforeOpen,
  initialSeen = [],
  initialRevealed = []
}: UseWorkGenerationOptions) {
  const router = useRouter();
  const [selected, setSelected] = useState<number | null>(null);
  const [phase, setPhase] = useState<WorkPhase>('idle');
  const [button, setButton] = useState<WorkButtonState>('idle');
  const [progress, setProgress] = useState(0);
  const [typed, setTyped] = useState(0);
  const [hasChip, setHasChip] = useState(false);
  const [seen, setSeen] = useState<readonly number[]>(initialSeen);
  const [isOpening, setIsOpening] = useState(false);
  // Portadas reveladas: dejan de verse como wireframe
  const [revealed, setRevealed] = useState<readonly number[]>(initialRevealed);
  // Mientras corre la cascada de entrada
  const [isCascading, setIsCascading] = useState(false);
  const [rendering, setRendering] = useState<readonly number[]>([]);

  const runId = useRef(0);
  const isFast = useRef(false);
  const pending = useRef(new Set<{ id: number; resolve: () => void }>());
  const flight = useRef<Animation | null>(null);
  const jitter = useRef(
    cases.map(() => Array.from({ length: COLUMNS }, () => Math.random()))
  );
  const seenRef = useRef<readonly number[]>([]);
  const selectedRef = useRef<number | null>(null);
  const revealedRef = useRef<readonly number[]>(initialRevealed);
  const cascadeTargets = useRef<readonly number[]>([]);

  useEffect(() => {
    seenRef.current = seen;
    selectedRef.current = selected;
    revealedRef.current = revealed;
  }, [seen, selected, revealed]);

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

  // El revelado cuenta lo que hace una herramienta de diseño con IA: primero
  // recorre las capas del wireframe y selecciona cada una (borde y manijas),
  // y luego pinta la portada real de arriba abajo, en escalones de píxeles,
  // con la línea de escaneo y destellos donde va el corte
  const paintReveal = useCallback(
    (index: number, progress: number) => {
      const frame = getFrame(index);
      const draft = frame?.querySelector<HTMLElement>('.wk-frame__draft');
      const scan = frame?.querySelector<HTMLElement>('.wk-frame__scan');
      if (!frame || !draft || !scan) return;
      const layers = [
        ...frame.querySelectorAll<HTMLElement>('.wk-wire__block')
      ].sort(
        (a, b) =>
          parseFloat(a.style.top) - parseFloat(b.style.top) ||
          parseFloat(a.style.left) - parseFloat(b.style.left)
      );
      let k = progress;
      if (layers.length) {
        // 1. Selección capa por capa durante la primera mitad
        const current = Math.floor(
          Math.min(1, progress / LAYERS_SHARE) * layers.length
        );
        layers.forEach((layer, order) => {
          const isActive = progress > 0 && progress < 1;
          layer.dataset.build = !isActive
            ? ''
            : order < current
              ? 'done'
              : order === current
                ? 'on'
                : '';
        });
        // 2. El pintado arranca un poco antes de terminar la selección
        k = Math.max(0, (progress - PAINT_FROM) / (1 - PAINT_FROM));
        if (progress >= 1) k = 1;
      }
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
      frame
        ?.querySelectorAll<HTMLElement>('.wk-wire__block')
        .forEach(layer => (layer.dataset.build = ''));
    },
    [getFrame]
  );

  // Termina de una vez la cascada de entrada si se interrumpe
  const completeCascade = useCallback(() => {
    if (!cascadeTargets.current.length) return;
    const pendingTargets = cascadeTargets.current;
    cascadeTargets.current = [];
    pendingTargets.forEach(target => paintReveal(target, 1));
    revealedRef.current = [...revealedRef.current, ...pendingTargets];
    setRevealed(revealedRef.current);
    setRendering([]);
    setIsCascading(false);
  }, [paintReveal]);

  // La miniatura del frame vuela en arco hasta el prompt
  const flyChip = useCallback(
    (index: number) =>
      new Promise<void>(resolve => {
        const frame = getFrame(index);
        const art = frame?.querySelector<HTMLElement>(
          '.wk-frame__fb > .wk-art, .wk-frame__fb > .wk-hero-shot'
        );
        // Donde aterriza: la miniatura del chip, con la misma forma del frame
        const thumb =
          getChipSlot()?.querySelector<HTMLElement>('[data-chip-thumb]');
        if (!frame || !art || !thumb || isReducedMotion()) {
          resolve();
          return;
        }
        const from = art.getBoundingClientRect();
        const to = thumb.getBoundingClientRect();
        const isPhone = frame.classList.contains('wk-frame--phone');
        const ghost = document.createElement('div');
        ghost.className = isPhone ? 'wk-ghost wk-ghost--phone' : 'wk-ghost';
        ghost.appendChild(art.cloneNode(true));
        Object.assign(ghost.style, {
          left: `${from.left}px`,
          top: `${from.top}px`,
          width: `${from.width}px`,
          height: `${from.height}px`
        });
        document.body.appendChild(ghost);
        // Misma forma de salida y de llegada: basta una escala pareja
        const scale = to.width / from.width;
        const endX = to.left - from.left;
        const endY = to.top - from.top;
        // Un salto suave: la miniatura sube un poco y cae en el chip por una
        // curva continua, sin quiebres a mitad de camino
        const lift = Math.min(endY, 0) - 90;
        flight.current = ghost.animate(
          Array.from({ length: FLIGHT_STEPS + 1 }, (_, step) => {
            const t = step / FLIGHT_STEPS;
            const k = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
            const x = endX * k;
            const y = 2 * (1 - k) * k * lift + k * k * endY;
            const size = 1 + (scale - 1) * k;
            const tilt = -5 * Math.sin(Math.PI * k);
            return {
              transform: `translate(${x}px, ${y}px) scale(${size}) rotate(${tilt}deg)`
            };
          }),
          {
            duration: FLIGHT_MS * speed,
            easing: 'linear',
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
      // La miniatura vuela y el prompt se escribe siempre, también en los
      // casos ya vistos; solo un segundo clic lo acelera
      isFast.current = false;
      flush();
      flight.current?.cancel();
      const item = cases[index];
      // Si la cascada de entrada no había terminado, se completa de una vez
      completeCascade();
      const wasSeen = seenRef.current.includes(index);
      const wasRevealed = revealedRef.current.includes(index);
      const previous = selectedRef.current;
      if (
        previous !== null &&
        previous !== index &&
        !revealedRef.current.includes(previous)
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
      if (!wasRevealed) paintReveal(index, 0);
      onGenerating?.(index);

      // Espera a que el chip (aún oculto) esté en la barra para medirlo
      await new Promise(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
      if (id !== runId.current) return;
      await flyChip(index);
      if (id !== runId.current) return;
      setHasChip(true);
      // Al aterrizar la miniatura, el prompt se escribe letra por letra
      // (también en los casos ya vistos). Un segundo clic lo completa de una
      // vez; luego el botón pasa directo a «Listo», sin carga
      const total = getPromptParts(promptVerb, item).reduce(
        (sum, part) => sum + part.text.length,
        0
      );
      for (let count = 1; count <= total; count++) {
        if (id !== runId.current) return;
        if (isFast.current) break;
        setTyped(count);
        await new Promise(resolve =>
          window.setTimeout(resolve, TYPE_MS * speed)
        );
      }
      if (id !== runId.current) return;
      setTyped(total);
      setProgress(1);
      setButton('done');
      setPhase('ready');
      // Si la portada aún era wireframe (Nodus), se revela rápido de fondo
      if (!wasRevealed) {
        void tween(500, k => paintReveal(index, k), id).then(() => {
          if (id === runId.current) paintReveal(index, 1);
        });
        revealedRef.current = [...revealedRef.current, index];
        setRevealed(revealedRef.current);
      }
      if (!wasSeen) setSeen(previous => [...previous, index]);
      onReady?.(index, !wasSeen && !isInstant);
    },
    [
      cases,
      completeCascade,
      flush,
      flyChip,
      onGenerating,
      onReady,
      paintReveal,
      promptVerb,
      resetReveal,
      speed,
      tween
    ]
  );

  // Al entrar al archivo: los casos se generan solos, uno tras otro. El prompt
  // escribe la orden, el botón se llena con el avance total y cada frame se
  // disuelve de wireframe a su portada real.
  const cascade = useCallback(
    async (promptText: string) => {
      const targets = cases
        .map((entry, index) => (entry.hero ? index : -1))
        .filter(index => index >= 0 && !revealedRef.current.includes(index));
      if (!targets.length) return;
      const id = ++runId.current;
      isFast.current = false;
      cascadeTargets.current = targets;
      const finish = () => {
        cascadeTargets.current = [];
        revealedRef.current = [...revealedRef.current, ...targets];
        setRevealed(revealedRef.current);
        setRendering([]);
      };
      if (isReducedMotion()) {
        targets.forEach(index => paintReveal(index, 1));
        finish();
        return;
      }
      setIsCascading(true);
      setPhase('gen');
      setButton('idle');
      setProgress(0);
      setTyped(0);
      for (let count = 1; count <= promptText.length; count++) {
        if (id !== runId.current) return;
        setTyped(count);
        await sleep(9);
      }
      if (id !== runId.current) return;
      setButton('ready');
      await sleep(160);
      if (id !== runId.current) return;
      setButton('press');
      await sleep(120);
      if (id !== runId.current) return;
      setButton('load');
      const total =
        CASCADE_FRAME_MS + CASCADE_STAGGER_MS * (targets.length - 1);
      let active: readonly number[] = [];
      await tween(
        total,
        k => {
          const time = k * total;
          const now: number[] = [];
          targets.forEach((index, order) => {
            const local = Math.min(
              1,
              Math.max(
                0,
                (time - order * CASCADE_STAGGER_MS) / CASCADE_FRAME_MS
              )
            );
            if (local > 0 && local < 1) now.push(index);
            paintReveal(index, local);
          });
          if (now.join() !== active.join()) {
            active = now;
            setRendering(now);
          }
          setProgress(k);
        },
        id
      );
      if (id !== runId.current) return;
      targets.forEach(index => paintReveal(index, 1));
      finish();
      setButton('done');
      await sleep(700);
      if (id !== runId.current) return;
      setIsCascading(false);
      setPhase('idle');
      setButton('idle');
      setProgress(0);
      setTyped(0);
    },
    [cases, paintReveal, sleep, tween]
  );

  const open = useCallback(
    async (index: number) => {
      if (isOpening) return;
      setIsOpening(true);
      onBeforeOpen?.(index);
      const item = cases[index];
      // La página del caso empieza a cargar ya, mientras la cámara se acerca
      router.prefetch(`/work/${item.slug}`);
      await zoomInto(item.frame);
      // El frame se vuelve la pantalla y, debajo, carga la página del caso
      const screen =
        getFrame(index)?.querySelector<HTMLElement>('.wk-frame__fb');
      if (screen && item.hero) {
        await playOpenTransition({
          frame: screen,
          isPhone: item.kind === 'app',
          mobileSrc: item.hero.mobile,
          desktopSrc: item.hero.desktop
        });
        // Por si la página tarda: la capa nunca se queda pegada
        window.setTimeout(() => releaseOpenTransition(0), 5000);
      }
      router.push(`/work/${item.slug}`);
    },
    [cases, getFrame, isOpening, onBeforeOpen, router, zoomInto]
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
      // Primer clic: la cámara se acerca y entra la ficha del caso; el
      // segundo clic (o «Ver caso») termina el zoom y lo abre
      void focusOn(cases[index].frame);
      void generate(index, seen.includes(index));
    },
    [cases, flush, focusOn, generate, open, phase, seen, selected]
  );

  const cancel = useCallback(() => {
    runId.current++;
    flush();
    flight.current?.cancel();
    completeCascade();
    if (selected !== null && !revealedRef.current.includes(selected)) {
      resetReveal(selected);
    }
    setSelected(null);
    setPhase('idle');
    setButton('idle');
    setProgress(0);
    setTyped(0);
    setHasChip(false);
  }, [completeCascade, flush, resetReveal, selected]);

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
    revealed,
    rendering,
    isCascading,
    isOpening,
    select,
    cancel,
    open,
    cascade
  };
}
