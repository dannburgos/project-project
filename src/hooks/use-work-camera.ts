'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject
} from 'react';

import { WORK_WORLD } from '@/content/work-canvas';
import type { WorkCamera } from '@/lib/work-session';
import type { WorkBox } from '@/content/work-canvas.types';

export type WorkTool = 'move' | 'hand' | 'comment';

type Camera = { x: number; y: number; s: number };

// El lienzo ocupa toda la vista y encima flotan: el panel de Capas a la
// izquierda (su espacio llega como leftSpace), la barra del archivo arriba,
// las herramientas y el prompt abajo y, con un caso elegido, su ficha a la
// derecha. Van a la par con .wk-top, .wk-dock y .wk-specs--drawer en
// work-canvas.css.
const PROMPT_SPACE_PX = 88;
const TOP_SPACE_PX = 88;
const DRAWER_SPACE_PX = 352;
// Cuánto del espacio libre ocupa el frame al acercarse, y el zoom máximo
const FOCUS_SHARE = 0.94;
const FOCUS_MAX_ZOOM = 2.2;
// Aire alrededor de los frames al ajustar la vista
const FIT_PAD_PX = 24;

type UseWorkCameraOptions = {
  vpRef: RefObject<HTMLDivElement | null>;
  worldRef: RefObject<HTMLDivElement | null>;
  miniViewRef: RefObject<HTMLElement | null>;
  // Escala del minimapa: px del minimapa por px del mundo
  miniScale: number;
  tool: WorkTool;
  isSpaceHand: boolean;
  // Al volver de un caso, la cámara arranca donde estaba antes de abrirlo
  initialCamera?: WorkCamera | null;
  // Lo que ocupa a la izquierda el panel de Capas
  leftSpace: number;
};

const MIN_ZOOM = 0.2;
const MAX_ZOOM = 3;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const isReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cámara del lienzo: arrastrar para mover (con la mano, espacio o la rueda
// del medio), rueda para desplazarse y ⌘/Ctrl + rueda para hacer zoom hacia
// el cursor. También ajusta todo a la pantalla, centra un frame y acerca la
// cámara a un frame antes de abrir su caso.
export function useWorkCamera({
  vpRef,
  worldRef,
  miniViewRef,
  miniScale,
  tool,
  isSpaceHand,
  initialCamera = null,
  leftSpace
}: UseWorkCameraOptions) {
  const cam = useRef<Camera>({ x: 0, y: 0, s: 1 });
  const animId = useRef(0);
  const isDragging = useRef(false);
  const shouldSuppressClick = useRef(false);
  const [zoom, setZoom] = useState(100);
  const toolRef = useRef(tool);
  const spaceRef = useRef(isSpaceHand);
  const leftRef = useRef(leftSpace);

  useEffect(() => {
    toolRef.current = tool;
    spaceRef.current = isSpaceHand;
    leftRef.current = leftSpace;
  }, [tool, isSpaceHand, leftSpace]);

  const apply = useCallback(() => {
    const vp = vpRef.current;
    const world = worldRef.current;
    if (!vp || !world) return;
    const { x, y, s } = cam.current;
    world.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    world.style.setProperty('--inv', (1 / s).toFixed(4));
    vp.style.setProperty('--gx', `${x}px`);
    vp.style.setProperty('--gy', `${y}px`);
    vp.style.setProperty('--gs', `${24 * s}px`);
    setZoom(Math.round(s * 100));
    const view = miniViewRef.current;
    if (view) {
      view.style.left = `${(-x / s) * miniScale}px`;
      view.style.top = `${(-y / s) * miniScale}px`;
      view.style.width = `${(vp.clientWidth / s) * miniScale}px`;
      view.style.height = `${(vp.clientHeight / s) * miniScale}px`;
    }
  }, [vpRef, worldRef, miniViewRef, miniScale]);

  const getFit = useCallback((): Camera => {
    const vp = vpRef.current;
    if (!vp) return cam.current;
    // Espacio libre: sin el riel, la barra de arriba ni el prompt de abajo
    const freeWidth = vp.clientWidth - leftRef.current - FIT_PAD_PX;
    const freeHeight = vp.clientHeight - TOP_SPACE_PX - PROMPT_SPACE_PX;
    const s = clamp(
      Math.min(
        (freeWidth - FIT_PAD_PX * 2) / WORK_WORLD.w,
        (freeHeight - FIT_PAD_PX) / WORK_WORLD.h
      ),
      MIN_ZOOM,
      1.4
    );
    return {
      s,
      x: leftRef.current + (freeWidth - WORK_WORLD.w * s) / 2,
      y: TOP_SPACE_PX + (freeHeight - WORK_WORLD.h * s) / 2
    };
  }, [vpRef]);

  // Lleva la cámara a otra posición con una curva suave
  const tween = useCallback(
    (to: Camera, duration: number) => {
      const id = ++animId.current;
      const from = { ...cam.current };
      const time = isReducedMotion() ? 0 : duration;
      return new Promise<void>(resolve => {
        if (!time) {
          cam.current = to;
          apply();
          resolve();
          return;
        }
        const start = performance.now();
        const step = (now: number) => {
          if (id !== animId.current) {
            resolve();
            return;
          }
          const k = Math.min(1, (now - start) / time);
          const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
          // El zoom avanza en escala logarítmica y el centro de la vista se
          // mueve en línea recta: así acercar y alejar se sienten parejos
          const vp = vpRef.current;
          const halfW = (vp?.clientWidth ?? 0) / 2;
          const halfH = (vp?.clientHeight ?? 0) / 2;
          const scale = from.s * (to.s / from.s) ** e;
          const fromCx = (halfW - from.x) / from.s;
          const fromCy = (halfH - from.y) / from.s;
          const toCx = (halfW - to.x) / to.s;
          const toCy = (halfH - to.y) / to.s;
          cam.current = {
            s: scale,
            x: halfW - (fromCx + (toCx - fromCx) * e) * scale,
            y: halfH - (fromCy + (toCy - fromCy) * e) * scale
          };
          apply();
          if (k < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      });
    },
    [apply, vpRef]
  );

  const zoomAt = useCallback(
    (factor: number, mx: number, my: number) => {
      animId.current++;
      const { x, y, s } = cam.current;
      const next = clamp(s * factor, MIN_ZOOM, MAX_ZOOM);
      cam.current = {
        s: next,
        x: mx - (mx - x) * (next / s),
        y: my - (my - y) * (next / s)
      };
      apply();
    },
    [apply]
  );

  const zoomBy = useCallback(
    (factor: number) => {
      const vp = vpRef.current;
      if (!vp) return;
      zoomAt(factor, vp.clientWidth / 2, vp.clientHeight / 2);
    },
    [vpRef, zoomAt]
  );

  const fit = useCallback(
    (duration = 550) => tween(getFit(), duration),
    [tween, getFit]
  );

  // El espacio libre de la vista con un caso elegido: sin el riel, la barra
  // de arriba, la ficha de la derecha ni el prompt
  const getFreeArea = useCallback(() => {
    const vp = vpRef.current;
    if (!vp) return null;
    return {
      left: leftRef.current,
      top: TOP_SPACE_PX,
      width: vp.clientWidth - leftRef.current - DRAWER_SPACE_PX,
      height: vp.clientHeight - TOP_SPACE_PX - PROMPT_SPACE_PX
    };
  }, [vpRef]);

  // Centra un frame en el espacio libre con la escala dada
  const centerOn = useCallback(
    (box: WorkBox, s: number): Camera | null => {
      const area = getFreeArea();
      if (!area) return null;
      return {
        s,
        x: area.left + area.width / 2 - (box.x + box.w / 2) * s,
        y: area.top + area.height / 2 - (box.y + box.h / 2) * s
      };
    },
    [getFreeArea]
  );

  // Lleva el frame al centro del espacio libre, sin cambiar el zoom
  const panTo = useCallback(
    (box: WorkBox) => {
      const target = centerOn(box, cam.current.s);
      return target ? tween(target, 500) : Promise.resolve();
    },
    [centerOn, tween]
  );

  // Al elegir un caso: la cámara se acerca con suavidad hasta que el frame
  // se ve grande y centrado, junto a su ficha
  const focusOn = useCallback(
    (box: WorkBox) => {
      const area = getFreeArea();
      if (!area) return Promise.resolve();
      const s = clamp(
        Math.min(
          (area.width * FOCUS_SHARE) / box.w,
          (area.height * FOCUS_SHARE) / box.h
        ),
        MIN_ZOOM,
        FOCUS_MAX_ZOOM
      );
      const target = centerOn(box, s);
      return target ? tween(target, 760) : Promise.resolve();
    },
    [centerOn, getFreeArea, tween]
  );

  // Cámara con el frame llenando la pantalla
  const getZoomInto = useCallback(
    (box: WorkBox): Camera => {
      const vp = vpRef.current;
      if (!vp) return cam.current;
      const width = vp.clientWidth;
      const height = vp.clientHeight;
      const s = Math.min((width * 0.9) / box.w, (height * 0.86) / box.h);
      return {
        s,
        x: width / 2 - (box.x + box.w / 2) * s,
        y: height / 2 - (box.y + box.h / 2) * s
      };
    },
    [vpRef]
  );

  // Acerca la cámara hasta que el frame llena la pantalla
  const zoomInto = useCallback(
    (box: WorkBox) => tween(getZoomInto(box), 720),
    [getZoomInto, tween]
  );

  // Vuelve a una cámara guardada
  const restore = useCallback(
    (saved: Camera, duration = 720) => tween(saved, duration),
    [tween]
  );

  // Pone la cámara en un punto sin animar
  const jumpTo = useCallback(
    (camera: Camera) => {
      animId.current++;
      cam.current = { ...camera };
      apply();
    },
    [apply]
  );

  // Punto del mundo bajo un punto de la pantalla
  const toWorld = useCallback(
    (clientX: number, clientY: number) => {
      const rect = vpRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0 };
      const { x, y, s } = cam.current;
      return {
        x: (clientX - rect.left - x) / s,
        y: (clientY - rect.top - y) / s
      };
    },
    [vpRef]
  );

  // Mueve la cámara al punto del minimapa
  const goToMini = useCallback(
    (wx: number, wy: number) => {
      const vp = vpRef.current;
      if (!vp) return;
      animId.current++;
      const { s } = cam.current;
      cam.current = {
        s,
        x: vp.clientWidth / 2 - wx * s,
        y: vp.clientHeight / 2 - wy * s
      };
      apply();
    },
    [vpRef, apply]
  );

  // El clic que termina un arrastre no debe abrir un frame
  const consumeSuppressedClick = useCallback(() => {
    if (!shouldSuppressClick.current) return false;
    shouldSuppressClick.current = false;
    return true;
  }, []);

  // Arrastre, rueda y ajuste inicial
  useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.button !== 1) return;
      const target = event.target as HTMLElement;
      if (target.closest('[data-wk-ui]')) return;
      const startX = event.clientX;
      const startY = event.clientY;
      const origin = { ...cam.current };
      // Como en Figma: solo la mano (o espacio, o la rueda presionada) arrastra
      // el lienzo; el cursor solo selecciona. Con las dos, un clic sin mover
      // abre el caso.
      const isHand =
        toolRef.current === 'hand' || spaceRef.current || event.button === 1;
      if (!isHand) return;
      let hasMoved = false;

      const handleMove = (moveEvent: PointerEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        if (!hasMoved && Math.hypot(dx, dy) < 5) return;
        if (!hasMoved) {
          hasMoved = true;
          isDragging.current = true;
          animId.current++;
          vp.dataset.dragging = 'true';
          try {
            vp.setPointerCapture(event.pointerId);
          } catch {
            // El puntero ya se soltó
          }
        }
        cam.current = { ...origin, x: origin.x + dx, y: origin.y + dy };
        apply();
      };

      const handleUp = () => {
        vp.removeEventListener('pointermove', handleMove);
        vp.removeEventListener('pointerup', handleUp);
        vp.removeEventListener('pointercancel', handleUp);
        if (hasMoved) shouldSuppressClick.current = true;
        isDragging.current = false;
        delete vp.dataset.dragging;
      };

      vp.addEventListener('pointermove', handleMove);
      vp.addEventListener('pointerup', handleUp);
      vp.addEventListener('pointercancel', handleUp);
    };

    const handleWheel = (event: WheelEvent) => {
      // Sobre la respuesta del prompt o un menú flotante, la rueda los
      // desplaza a ellos, no al lienzo
      const target = event.target as HTMLElement;
      if (target.closest('[data-wk-scroll]')) return;
      event.preventDefault();
      animId.current++;
      const rect = vp.getBoundingClientRect();
      if (event.ctrlKey || event.metaKey) {
        zoomAt(
          Math.exp(-event.deltaY * 0.0022),
          event.clientX - rect.left,
          event.clientY - rect.top
        );
        return;
      }
      cam.current = {
        ...cam.current,
        x: cam.current.x - event.deltaX,
        y: cam.current.y - event.deltaY
      };
      apply();
    };

    const handleResize = () => {
      cam.current = getFit();
      apply();
    };

    vp.addEventListener('pointerdown', handlePointerDown);
    vp.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('resize', handleResize);

    // Entrada: la cámara llega un poco lejos y se acomoda. Si se vuelve de un
    // caso, queda de una vez donde estaba
    const target = getFit();
    if (initialCamera) {
      cam.current = { ...initialCamera };
      apply();
    } else if (isReducedMotion()) {
      cam.current = target;
      apply();
    } else {
      cam.current = {
        s: target.s * 0.92,
        x: target.x + WORK_WORLD.w * target.s * 0.04,
        y: target.y + WORK_WORLD.h * target.s * 0.04 + 20
      };
      apply();
      void tween(target, 1100);
    }

    return () => {
      vp.removeEventListener('pointerdown', handlePointerDown);
      vp.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', handleResize);
    };
  }, [vpRef, apply, getFit, tween, zoomAt, initialCamera]);

  return {
    zoom,
    isDragging,
    fit,
    zoomBy,
    panTo,
    focusOn,
    zoomInto,
    toWorld,
    goToMini,
    consumeSuppressedClick,
    getCamera: () => ({ ...cam.current }),
    getZoomInto,
    jumpTo,
    restore
  };
}
