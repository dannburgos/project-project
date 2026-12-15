'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject
} from 'react';

import {
  PULSO_PLAYER_STEPS,
  PULSO_PLAYER_TIMING
} from '../pulso-player-script';
import {
  findPulsoHotspot,
  getPulsoRectCenter,
  isSamePulsoRect,
  measurePulsoHotspot,
  measurePulsoZones,
  revealPulsoHotspot
} from '../pulso-player-measure.util';
import type {
  PulsoPlayerEventKey,
  PulsoPlayerPoint,
  PulsoPlayerRect,
  PulsoPlayerSpeed,
  PulsoPlayerZone
} from '../types/pulso.types';
import type { usePulsoFlow } from './use-pulso-flow';

// Dónde descansa el cursor antes del primer toque (abajo a la derecha)
const START_POINTER: PulsoPlayerPoint = { x: 280, y: 700 };

// Cuánto se sigue a una zona mientras la pantalla termina de animarse
const TRACKING_MS = 1100;

const SPEED_FALLBACK: PulsoPlayerSpeed = 1;

type UsePulsoPlayerOptions = {
  flow: ReturnType<typeof usePulsoFlow>;
  deviceRef: RefObject<HTMLDivElement | null>;
};

// Motor del reproductor: recorre el guion paso a paso. Cada toque es real: el
// cursor viaja hasta la zona, la resalta, la presiona y hace clic sobre ella,
// así que el prototipo navega y anima exactamente como lo haría una persona
export function usePulsoPlayer({ flow, deviceRef }: UsePulsoPlayerOptions) {
  const steps = PULSO_PLAYER_STEPS;
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [speed, setSpeed] = useState<PulsoPlayerSpeed>(SPEED_FALLBACK);
  const [areZonesVisible, setAreZonesVisible] = useState(false);
  // Cambia cada vez que se pide repetir un paso (aunque sea el mismo)
  const [runId, setRunId] = useState(0);

  const [aim, setAim] = useState<PulsoPlayerRect | null>(null);
  const [pointer, setPointer] = useState<PulsoPlayerPoint>(START_POINTER);
  const [isPressing, setIsPressing] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [activeEvent, setActiveEvent] = useState<PulsoPlayerEventKey | null>(
    null
  );
  const [zones, setZones] = useState<PulsoPlayerZone[]>([]);

  const flowRef = useRef(flow);
  useEffect(() => {
    flowRef.current = flow;
  });

  const step = steps[stepIndex];

  // Sigue una medida durante un rato: las tarjetas entran con animación y la
  // zona se mueve hasta quedar en su sitio
  const track = useCallback(
    (measure: () => void, isCancelled: () => boolean) => {
      const start = performance.now();
      const frame = () => {
        if (isCancelled()) return;
        measure();
        if (performance.now() - start < TRACKING_MS) {
          requestAnimationFrame(frame);
        }
      };
      requestAnimationFrame(frame);
    },
    []
  );

  // El guion de un paso
  useEffect(() => {
    let isCancelled = false;
    const timers: number[] = [];
    const cancelled = () => isCancelled;
    const sleep = (ms: number) =>
      new Promise<void>(resolve => {
        timers.push(window.setTimeout(resolve, ms / speed));
      });
    const nextFrames = () =>
      new Promise<void>(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );

    const run = async () => {
      const device = deviceRef.current;
      if (!device) return;
      const timing = PULSO_PLAYER_TIMING;

      // 1. El recorrido debe estar donde el paso empieza (al saltar, al
      // repetir o al volver atrás)
      const current = flowRef.current;
      if (
        current.screen !== step.screen ||
        current.homeState !== step.homeState
      ) {
        current.goTo(step.screen, step.homeState);
        await nextFrames();
        if (cancelled()) return;
      }

      setActiveEvent(null);

      // 2. Hecho: pasa el tiempo y el inicio cambia solo
      if (step.event) {
        const { event } = step;
        setAim(null);
        setActiveEvent(event.key);
        if (!isPlaying) return;
        await sleep(timing.event);
        if (cancelled()) return;
        flowRef.current.goTo(event.screen, event.homeState);
        advance();
        return;
      }

      const key = step.hotspot;
      if (!key) return;

      // 3. Zonas que deben estar marcadas antes del toque (al saltar al paso)
      for (const prepKey of step.prep ?? []) {
        const prepElement = findPulsoHotspot(device, prepKey);
        if (prepElement && prepElement.dataset.pulsoOn !== 'true') {
          prepElement.click();
          await nextFrames();
          if (cancelled()) return;
        }
      }

      // 4. La zona se resalta (y se sigue mientras la pantalla se acomoda)
      const target = findPulsoHotspot(device, key);
      if (target) revealPulsoHotspot(target);
      let lastAim: PulsoPlayerRect | null = null;
      const measureAim = () => {
        const rect = measurePulsoHotspot(device, key);
        if (!isSamePulsoRect(rect, lastAim)) {
          lastAim = rect;
          setAim(rect);
        }
      };
      track(measureAim, cancelled);
      if (!isPlaying) return;

      // 5. El cursor viaja hasta la zona
      await sleep(timing.settle);
      if (cancelled()) return;
      measureAim();
      if (lastAim) setPointer(getPulsoRectCenter(lastAim));
      await sleep(timing.travel + timing.hold);
      if (cancelled()) return;

      // 6. El dedo se hunde y se hace el toque de verdad
      setIsPressing(true);
      await sleep(timing.press);
      if (cancelled()) return;
      findPulsoHotspot(device, key)?.click();
      setTapCount(count => count + 1);
      window.setTimeout(() => setIsPressing(false), 220);
      advance();
    };

    const advance = () => {
      if (stepIndex + 1 >= steps.length) {
        setIsPlaying(false);
        setIsEnded(true);
        setAim(null);
        return;
      }
      setStepIndex(stepIndex + 1);
    };

    void run();
    return () => {
      isCancelled = true;
      timers.forEach(id => window.clearTimeout(id));
    };
  }, [
    stepIndex,
    isPlaying,
    speed,
    runId,
    step,
    steps.length,
    deviceRef,
    track
  ]);

  // Todas las zonas tocables de la pantalla (cuando se piden)
  useEffect(() => {
    const device = deviceRef.current;
    if (!areZonesVisible || !device) return;
    let isCancelled = false;
    track(
      () => setZones(measurePulsoZones(device)),
      () => isCancelled
    );
    return () => {
      isCancelled = true;
    };
  }, [areZonesVisible, flow.screen, flow.homeState, deviceRef, track]);

  const jumpTo = useCallback(
    (index: number) => {
      setIsEnded(false);
      setActiveEvent(null);
      setStepIndex(Math.max(0, Math.min(steps.length - 1, index)));
      setRunId(id => id + 1);
    },
    [steps.length]
  );

  const togglePlaying = () => {
    if (isEnded) {
      jumpTo(0);
      setHasPlayed(true);
      setIsPlaying(true);
      return;
    }
    setHasPlayed(true);
    setIsPlaying(playing => !playing);
  };

  const restart = () => {
    jumpTo(0);
    setHasPlayed(true);
    setIsPlaying(true);
  };

  return {
    steps,
    step,
    stepIndex,
    isPlaying,
    isEnded,
    hasPlayed,
    speed,
    areZonesVisible,
    runId,
    aim: isEnded ? null : aim,
    pointer,
    isPressing,
    tapCount,
    activeEvent,
    zones,
    setSpeed,
    togglePlaying,
    restart,
    jumpTo,
    previous: () => jumpTo(stepIndex - 1),
    next: () => jumpTo(stepIndex + 1),
    toggleZones: () => setAreZonesVisible(visible => !visible)
  };
}
