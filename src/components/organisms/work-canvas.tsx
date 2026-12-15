'use client';

import { Frame } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent
} from 'react';

import { getHeroPieces } from '@/components/atoms/work-hero';
import { WorkAboutFrame } from '@/components/molecules/work-about-frame';
import { WorkFrame } from '@/components/molecules/work-frame';
import { WorkPanelBar } from '@/components/molecules/work-panel-bar';
import { WorkLayers } from '@/components/molecules/work-layers';
import { WorkPromptBar } from '@/components/molecules/work-prompt-bar';
import { WorkToolbar } from '@/components/molecules/work-toolbar';
import { WorkSpecs } from '@/components/molecules/work-specs';
import { WorkTopBar } from '@/components/molecules/work-top-bar';
import {
  WORK_WORLD,
  workAbout,
  workCanvasCopy as copy,
  workCases as baseCases,
  workCollaborators as collaborators,
  workLinks,
  workSections
} from '@/content/work-canvas';
import type { WorkLayerNode } from '@/content/work-canvas.types';
import { workCaseLayers } from '@/content/work-case-layers';
import { useExitPresence } from '@/hooks/use-exit-presence';
import { useWorkCamera, type WorkTool } from '@/hooks/use-work-camera';
import { WORK_CHAT_MAX, useWorkCursorChat } from '@/hooks/use-work-cursor-chat';
import { useWorkGeneration } from '@/hooks/use-work-generation';
import { useWorkPresence } from '@/hooks/use-work-presence';
import { useWorkShortcuts } from '@/hooks/use-work-shortcuts';
import { cn } from '@/lib/utils';
import {
  playReturnTransition,
  releaseOpenTransition
} from '@/lib/work-open-transition';
import {
  clearWorkReturn,
  getWorkRevealed,
  getWorkSectionOffsets,
  getWorkSeen,
  hasWorkCascaded,
  markWorkCascaded,
  peekWorkReturn,
  saveWorkCamera,
  saveWorkRevealed,
  saveWorkSectionOffsets,
  saveWorkSeen,
  type WorkSectionOffsets
} from '@/lib/work-session';

// Lo que dura el zoom out al volver de un caso
const RETURN_MS = 1100;

// Lo que dura la salida de la ficha (va a la par con .wk-specs--leaving)
const SHEET_EXIT_MS = 360;

// Espera antes de la cascada de entrada: que la cámara termine de llegar
const CASCADE_DELAY_MS = 800;

// Lo que ocupa a la izquierda el panel de Capas (abierto o plegado), para
// que la cámara deje los frames en el espacio libre. Va a la par con .wk-layers
// en work-canvas.css (12 + 236 + 16, y plegado solo su margen)
const LAYERS_SPACE = 264;
const COLLAPSED_LAYERS_SPACE = 16;

// Mientras se arrastra, una sección no se mueve hasta que el puntero se
// desplaza esto (px de pantalla): un clic sin querer no la mueve
const SECTION_DRAG_THRESHOLD = 4;

type Box = { x: number; y: number; w: number; h: number };

// A qué sección del tablero pertenece un frame: la que contiene su centro
function getSectionIndex(frame: Box) {
  const cx = frame.x + frame.w / 2;
  const cy = frame.y + frame.h / 2;
  return workSections.findIndex(
    section =>
      cx >= section.x &&
      cx <= section.x + section.w &&
      cy >= section.y &&
      cy <= section.y + section.h
  );
}

const CASE_SECTIONS = baseCases.map(entry => getSectionIndex(entry.frame));
const ABOUT_SECTION = getSectionIndex(workAbout.frame);

const NO_OFFSET = { x: 0, y: 0 };

// Aire mínimo entre secciones: a los lados poco; arriba y abajo un poco más,
// porque ahí va la etiqueta de cada sección. Y cuánto se puede sacar una
// sección del tablero al arrastrarla
const SECTION_GAP = { x: 24, y: 40 };
const BOARD_MARGIN = { x: 400, y: 300 };

// El acomodo de una sección que se soltó encima de otra: suave y sin tirones.
// Dura más cuanto más lejos va, y arranca y frena con calma
const SECTION_SETTLE_EASE = 'cubic-bezier(0.45, 0, 0.15, 1)';
const getSettleMs = (distance: number) =>
  Math.round(420 + Math.min(480, distance * 0.9));

const isOverlapping = (a: Box, b: Box) =>
  a.x < b.x + b.w + SECTION_GAP.x &&
  a.x + a.w + SECTION_GAP.x > b.x &&
  a.y < b.y + b.h + SECTION_GAP.y &&
  a.y + a.h + SECTION_GAP.y > b.y;

// Si una sección quedó encima de otra, el lugar libre más cercano a donde
// se soltó: pegada a un lado de alguna de las demás. Sin lugar, se queda donde
// estaba.
function settleSection(dropped: Box, others: Box[], fallback: Box) {
  if (!others.some(other => isOverlapping(dropped, other))) {
    return dropped;
  }
  const minX = -BOARD_MARGIN.x;
  const maxX = WORK_WORLD.w + BOARD_MARGIN.x - dropped.w;
  const minY = -BOARD_MARGIN.y;
  const maxY = WORK_WORLD.h + BOARD_MARGIN.y - dropped.h;
  const candidates = others.flatMap(other => [
    { ...dropped, x: other.x - dropped.w - SECTION_GAP.x },
    { ...dropped, x: other.x + other.w + SECTION_GAP.x },
    { ...dropped, y: other.y - dropped.h - SECTION_GAP.y },
    { ...dropped, y: other.y + other.h + SECTION_GAP.y }
  ]);
  const free = candidates.filter(
    candidate =>
      candidate.x >= minX &&
      candidate.x <= maxX &&
      candidate.y >= minY &&
      candidate.y <= maxY &&
      !others.some(other => isOverlapping(candidate, other))
  );
  if (free.length === 0) return fallback;
  return free.reduce((best, candidate) =>
    Math.hypot(candidate.x - dropped.x, candidate.y - dropped.y) <
    Math.hypot(best.x - dropped.x, best.y - dropped.y)
      ? candidate
      : best
  );
}

function shiftFrame<T extends { frame: Box }>(
  entry: T,
  sectionIndex: number,
  offsets: WorkSectionOffsets
): T {
  const offset = offsets[workSections[sectionIndex]?.label] ?? NO_OFFSET;
  if (!offset.x && !offset.y) return entry;
  return {
    ...entry,
    frame: {
      ...entry.frame,
      x: entry.frame.x + offset.x,
      y: entry.frame.y + offset.y
    }
  };
}

// Curva de una conexión entre dos frames, con su punto de salida y su flecha
function linkPath(
  cases: typeof baseCases,
  from: number,
  to: number,
  side: 'r' | 'b'
) {
  const A = cases[from].frame;
  const B = cases[to].frame;
  if (side === 'r') {
    const x1 = A.x + A.w + 6;
    const y1 = A.y + A.h / 2;
    const x2 = B.x - 10;
    const y2 = B.y + B.h / 2;
    const k = Math.max(30, (x2 - x1) * 0.5);
    return {
      start: { x: x1, y: y1 },
      d: `M${x1} ${y1} C${x1 + k} ${y1},${x2 - k} ${y2},${x2} ${y2}`,
      head: `M${x2} ${y2} l-8 -5 v10z`
    };
  }
  const x1 = A.x + A.w / 2;
  const y1 = A.y + A.h + 6;
  const x2 = B.x + B.w / 2;
  const y2 = B.y - 10;
  return {
    start: { x: x1, y: y1 },
    d: `M${x1} ${y1} C${x1} ${y1 + 40},${x2} ${y2 - 40},${x2} ${y2}`,
    head: `M${x2} ${y2} l-5 -8 h10z`
  };
}

// Work como un archivo de Figma en el que cada caso se genera con un prompt.
// En escritorio: Capas a la izquierda, el lienzo con los frames al centro y
// las specs a la derecha. En celular: los casos en lista, con el prompt fijo
// abajo y las specs debajo de la lista.
export function WorkCanvas() {
  const rootRef = useRef<HTMLDivElement>(null);
  const vpRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<WorkTool>('move');
  // Dónde dejó el usuario cada sección: se conserva al entrar a un caso y
  // volver, pero no al recargar
  const [offsets, setOffsets] = useState<WorkSectionOffsets>(
    getWorkSectionOffsets
  );
  // Los frames con sus secciones movidas (todo lo demás parte de aquí)
  const cases = useMemo(
    () =>
      baseCases.map((entry, index) =>
        shiftFrame(entry, CASE_SECTIONS[index], offsets)
      ),
    [offsets]
  );
  const about = useMemo(
    () => shiftFrame(workAbout, ABOUT_SECTION, offsets),
    [offsets]
  );
  // Ana y Leo también pasan por «Sobre mí» e invitan a verlo
  const presenceStops = useMemo(() => [about], [about]);
  const [isSpaceHand, setIsSpaceHand] = useState(false);
  const [hidden, setHidden] = useState<readonly number[]>([]);
  const [locked, setLocked] = useState<readonly number[]>([]);
  const [shaking, setShaking] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef(0);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2000);
  }, []);

  // Si se vuelve de un caso: a qué cámara y desde qué caso
  const [returning] = useState(peekWorkReturn);

  // Panel de Capas: fijo a la izquierda; se pliega desde su encabezado
  const [isLayersCollapsed, setIsLayersCollapsed] = useState(false);

  const camera = useWorkCamera({
    leftSpace: isLayersCollapsed ? COLLAPSED_LAYERS_SPACE : LAYERS_SPACE,
    initialCamera: returning?.camera,
    vpRef,
    worldRef,
    tool,
    isSpaceHand
  });

  // El frame visible de un caso: el del lienzo o el de la lista del celular
  const getFrame = useCallback((index: number) => {
    const frames = rootRef.current?.querySelectorAll<HTMLElement>(
      `[data-frame="${index}"]`
    );
    return (
      Array.from(frames ?? []).find(frame => frame.offsetParent !== null) ??
      null
    );
  }, []);

  const [isBusy, setIsBusy] = useState(false);
  // La pieza del hero que se señala desde «Componentes»
  const [located, setLocated] = useState<string | null>(null);
  // La capa del panel por la que pasa el cursor: se marca sobre su card
  const [hoveredLayer, setHoveredLayer] = useState<{
    index: number;
    layer: WorkLayerNode;
  } | null>(null);
  const presence = useWorkPresence({
    vpRef,
    cases,
    extraStops: presenceStops,
    collaborators,
    hidden,
    isBusy,
    toWorld: camera.toWorld
  });
  const { watch, say, clearPeer, crossRef } = presence;

  const generation = useWorkGeneration({
    cases,
    promptVerb: copy.promptVerb,
    getFrame,
    focusOn: camera.focusOn,
    zoomInto: camera.zoomInto,
    initialSeen: getWorkSeen(),
    initialRevealed: getWorkRevealed(),
    onBeforeOpen: () => saveWorkCamera(camera.getCamera()),
    onGenerating: index => {
      setIsBusy(true);
      watch(index, copy.watching);
    },
    onReady: (index, isFirstTime) => {
      setIsBusy(false);
      clearPeer();
      if (isFirstTime) {
        showToast(copy.toasts.ready);
        window.setTimeout(() => say(1, copy.specsReady, index), 300);
      }
    }
  });

  const { seen } = generation;

  useEffect(() => {
    saveWorkSeen(seen);
  }, [seen]);

  useEffect(() => {
    saveWorkRevealed(generation.revealed);
  }, [generation.revealed]);

  // La primera vez que se entra en la visita, los casos se generan solos
  const { cascade } = generation;
  useEffect(() => {
    if (hasWorkCascaded()) return;
    const timer = window.setTimeout(() => {
      markWorkCascaded();
      void cascade(copy.cascadePrompt);
    }, CASCADE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [cascade]);

  // Al volver de un caso, la pantalla se encoge hasta su frame
  const { jumpTo, getZoomInto, restore } = camera;
  const hasReturned = useRef(false);
  useEffect(() => {
    if (hasReturned.current) return;
    hasReturned.current = true;
    // Si no hay vuelta que animar (se entró al caso por un enlace, se
    // recargó o pasó demasiado), la portada que cubre la pantalla se va
    if (!returning) {
      releaseOpenTransition(0);
      return;
    }
    clearWorkReturn();
    const index = cases.findIndex(entry => entry.slug === returning.slug);
    const entry = cases[index];
    const screen = getFrame(index)?.querySelector<HTMLElement>('.wk-frame__fb');
    const hero = entry?.hero;
    if (!hero || !screen) {
      releaseOpenTransition(0);
      return;
    }
    // La cámara arranca con el frame llenando la pantalla y hace zoom out
    // hasta donde estaba; la portada la acompaña encima
    jumpTo(getZoomInto(entry.frame));
    requestAnimationFrame(() => {
      void restore(returning.camera, RETURN_MS);
      void playReturnTransition({
        frame: screen,
        isPhone: entry.kind === 'app',
        mobileSrc: hero.mobile,
        desktopSrc: hero.desktop,
        duration: RETURN_MS
      });
    });
  }, [returning, cases, getFrame, jumpTo, getZoomInto, restore]);
  const item = generation.selected !== null ? cases[generation.selected] : null;
  // La ficha sigue a la vista mientras sale por la derecha al cerrarse
  const sheet = useExitPresence(
    generation.phase !== 'idle' ? item : null,
    SHEET_EXIT_MS
  );

  // Al ver todos los casos, un agradecimiento
  useEffect(() => {
    if (seen.length !== baseCases.length) return;
    const timer = window.setTimeout(() => showToast(copy.toasts.allSeen), 1000);
    return () => window.clearTimeout(timer);
  }, [seen.length, showToast]);

  const handleSelect = (index: number) => {
    if (camera.consumeSuppressedClick()) return;
    // Cursor y mano abren el caso con un clic; comentar solo deja pines
    if (tool === 'comment' || hidden.includes(index)) return;
    if (locked.includes(index)) {
      setShaking(index);
      window.setTimeout(() => setShaking(null), 420);
      showToast(copy.locked);
      return;
    }
    generation.select(index);
  };

  // Clic en el texto del prompt: escribe el de otro caso al azar (nunca el
  // mismo), de los que se pueden abrir y, si quedan, de los no vistos
  const handleSuggest = () => {
    const available = cases
      .map((_, index) => index)
      .filter(
        index =>
          index !== generation.selected &&
          !hidden.includes(index) &&
          !locked.includes(index)
      );
    const unseen = available.filter(index => !seen.includes(index));
    const pool = unseen.length > 0 ? unseen : available;
    if (pool.length === 0) return;
    const index = pool[Math.floor(Math.random() * pool.length)];
    void camera.panTo(cases[index].frame);
    generation.select(index);
  };

  const handleOpen = () => {
    if (generation.selected !== null && generation.phase === 'ready') {
      void generation.open(generation.selected);
    }
  };

  const handleToggleHidden = (index: number) => {
    setHidden(previous =>
      previous.includes(index)
        ? previous.filter(value => value !== index)
        : [...previous, index]
    );
    if (generation.selected === index) generation.cancel();
  };

  const handleToggleLocked = (index: number) => {
    const isLocked = locked.includes(index);
    setLocked(previous =>
      isLocked
        ? previous.filter(value => value !== index)
        : [...previous, index]
    );
    showToast(`${isLocked ? copy.unlock : copy.lock} · ${cases[index].number}`);
  };

  // Marca en el frame la pieza que se señala desde el panel
  const handleLocate = (part: string | null) => {
    if (generation.selected === null) return;
    setLocated(part);
    const frame = getFrame(generation.selected);
    frame
      ?.querySelectorAll<HTMLElement>('.wk-frame__fb > .wk-art [data-part]')
      .forEach(element => {
        element.dataset.located = String(element.dataset.part === part);
      });
    presence.setHot(part ? generation.selected : null);
  };

  const handleCopy = (hex: string) => {
    void navigator.clipboard?.writeText(hex).catch(() => undefined);
    showToast(`${copy.panel.copied} ${hex}`);
  };

  const handleCanvasClick = (event: MouseEvent<HTMLDivElement>) => {
    if (tool !== 'comment') return;
    if (camera.consumeSuppressedClick()) return;
    const target = event.target as HTMLElement;
    if (target.closest('[data-wk-ui], .wk-pin')) return;
    presence.addPin(event.clientX, event.clientY);
  };

  // «Sobre mí» lleva a About, salvo si el clic cerraba un arrastre o se
  // está comentando (ahí solo deja el pin)
  const handleAboutClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (camera.consumeSuppressedClick() || tool === 'comment') {
      event.preventDefault();
    }
  };

  const handleToggleCollab = () => {
    const next = !presence.isCollabOn;
    presence.setIsCollabOn(next);
    showToast(
      next ? copy.toasts.collaboratorsOn : copy.toasts.collaboratorsOff
    );
  };

  // Cursor chat: con «/» escribes en una burbuja pegada a tu cursor
  const {
    state: chatState,
    text: chatText,
    open: openChat,
    close: closeChat,
    type: typeChat,
    send: sendChat
  } = useWorkCursorChat({
    onSend: () => {
      if (!presence.isCollabOn) return;
      const replies = copy.chatReplies;
      const reply = replies[Math.floor(Math.random() * replies.length)];
      const who = Math.random() < 0.5 ? 0 : 1;
      window.setTimeout(() => say(who, reply), 900);
    }
  });

  useWorkShortcuts({
    phase: generation.phase,
    onTool: setTool,
    onSpaceHand: setIsSpaceHand,
    onFit: () => void camera.fit(),
    onZoom: camera.zoomBy,
    onCancel: () =>
      generation.phase === 'idle' ? setTool('move') : generation.cancel(),
    onOpen: handleOpen,
    onGaps: isOn => (isOn ? presence.showGaps() : presence.hideGaps()),
    onChat: openChat
  });

  // Con el cursor (la flecha), una sección se arrastra por el tablero y se
  // lleva sus frames. Mientras se arrastra se mueven en el DOM y, al soltar,
  // la posición queda guardada. Sin moverla de verdad, un clic no hace nada.
  const handleSectionPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
    sectionIndex: number
  ) => {
    if (tool !== 'move' || isSpaceHand || event.button !== 0) return;
    const section = workSections[sectionIndex];
    const base = offsets[section.label] ?? NO_OFFSET;
    const start = camera.toWorld(event.clientX, event.clientY);
    const startX = event.clientX;
    const startY = event.clientY;
    // Sin alejarse demasiado del tablero
    const minX = -BOARD_MARGIN.x - section.x;
    const maxX = WORK_WORLD.w + BOARD_MARGIN.x - section.x - section.w;
    const minY = -BOARD_MARGIN.y - section.y;
    const maxY = WORK_WORLD.h + BOARD_MARGIN.y - section.y - section.h;
    const moving: HTMLElement[] = [event.currentTarget];
    baseCases.forEach((_, index) => {
      if (CASE_SECTIONS[index] !== sectionIndex) return;
      const frame = getFrame(index);
      if (frame) moving.push(frame);
    });
    if (ABOUT_SECTION === sectionIndex) {
      const aboutFrame =
        rootRef.current?.querySelector<HTMLElement>('.wk-about');
      if (aboutFrame) moving.push(aboutFrame);
    }
    let current = base;
    let hasMoved = false;
    // Donde están las demás secciones, para acomodar la que se suelta encima
    const others = workSections
      .map((other, index) => ({
        index,
        x: other.x + (offsets[other.label]?.x ?? 0),
        y: other.y + (offsets[other.label]?.y ?? 0),
        w: other.w,
        h: other.h
      }))
      .filter(other => other.index !== sectionIndex);
    // Mientras se arrastra, la sección va por encima de las demás
    moving.forEach(element => {
      element.style.zIndex = '40';
    });

    const handleMove = (moveEvent: PointerEvent) => {
      if (
        !hasMoved &&
        Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) <
          SECTION_DRAG_THRESHOLD
      ) {
        return;
      }
      hasMoved = true;
      const point = camera.toWorld(moveEvent.clientX, moveEvent.clientY);
      current = {
        x: Math.min(maxX, Math.max(minX, base.x + point.x - start.x)),
        y: Math.min(maxY, Math.max(minY, base.y + point.y - start.y))
      };
      moving.forEach(element => {
        element.style.translate = `${current.x - base.x}px ${current.y - base.y}px`;
      });
    };

    const finish = (final: { x: number; y: number }) => {
      moving.forEach(element => {
        element.style.transition = '';
        element.style.translate = '';
        element.style.zIndex = '';
      });
      if (final.x === base.x && final.y === base.y) return;
      const next = { ...offsets, [section.label]: final };
      saveWorkSectionOffsets(next);
      setOffsets(next);
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
      if (!hasMoved) {
        moving.forEach(element => {
          element.style.zIndex = '';
        });
        return;
      }
      // Si quedó encima de otra, se acomoda en el lugar libre más cercano
      const rect = {
        x: section.x + current.x,
        y: section.y + current.y,
        w: section.w,
        h: section.h
      };
      const home = {
        x: section.x + base.x,
        y: section.y + base.y,
        w: section.w,
        h: section.h
      };
      const spot = settleSection(rect, others, home);
      const final = { x: spot.x - section.x, y: spot.y - section.y };
      if (final.x === current.x && final.y === current.y) {
        finish(final);
        return;
      }
      const settleMs = getSettleMs(
        Math.hypot(final.x - current.x, final.y - current.y)
      );
      moving.forEach(element => {
        element.style.transition = `translate ${settleMs}ms ${SECTION_SETTLE_EASE}`;
        element.style.translate = `${final.x - base.x}px ${final.y - base.y}px`;
      });
      window.setTimeout(() => finish(final), settleMs + 30);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const frameProps = (index: number) => {
    const entry = cases[index];
    const isWorking =
      generation.selected === index && generation.phase === 'gen';
    const isSeen = seen.includes(index);
    const isRevealed = generation.revealed.includes(index);
    const peerInfo =
      presence.peer?.frame === index
        ? collaborators[presence.peer.collaborator]
        : null;
    // Un caso ya visto no lleva medidas ni etiqueta
    const dims = isSeen
      ? ''
      : isWorking && generation.button === 'load'
        ? `${copy.rendering} ${Math.round(generation.progress * 100)}%`
        : entry.kind === 'app'
          ? '390 × 844'
          : '1440 × 900';
    return {
      item: entry,
      index,
      dims,
      draftLabel: copy.draft,
      ariaLabel: `${copy.promptVerb} ${entry.number}: ${entry.name}, ${entry.category}`,
      located:
        generation.selected === index && located
          ? (getHeroPieces(entry).find(piece => piece.label === located) ??
            null)
          : null,
      part:
        hoveredLayer?.index === index
          ? { label: hoveredLayer.layer.name, box: hoveredLayer.layer.box }
          : null,
      isSelected: generation.selected === index,
      isHot: presence.hot === index,
      isSeen,
      isRevealed,
      isWorking,
      isRendering:
        (isWorking && generation.button === 'load') ||
        generation.rendering.includes(index),
      isHidden: hidden.includes(index),
      isLocked: locked.includes(index),
      isShaking: shaking === index,
      peer: peerInfo ? { name: peerInfo.name, color: peerInfo.color } : null,
      onSelect: handleSelect,
      onHover: presence.setHot
    };
  };

  return (
    <div
      ref={rootRef}
      className={cn('wk', returning && 'wk--returning')}
      data-surface="light"
      data-tool={isSpaceHand ? 'hand' : tool}
    >
      <WorkTopBar
        copy={copy}
        collaborators={collaborators}
        isCollabOn={presence.isCollabOn}
        onToggleCollab={handleToggleCollab}
        actions={
          <WorkPanelBar
            copy={copy.file}
            zoom={camera.zoom}
            onZoomIn={() => camera.zoomBy(1.2)}
            onZoomOut={() => camera.zoomBy(1 / 1.2)}
            onFit={() => void camera.fit()}
            tools={
              <WorkToolbar
                copy={copy.tools}
                tool={tool}
                onTool={setTool}
                isInline
              />
            }
          />
        }
      />

      <div className="wk__main">
        <WorkLayers
          cases={cases}
          copy={copy}
          selected={generation.selected}
          hot={presence.hot}
          hidden={hidden}
          locked={locked}
          onSelect={index => {
            void camera.panTo(cases[index].frame);
            handleSelect(index);
          }}
          onHover={presence.setHot}
          onToggleHidden={handleToggleHidden}
          onToggleLocked={handleToggleLocked}
          isCollapsed={isLayersCollapsed}
          onToggleCollapsed={() => setIsLayersCollapsed(previous => !previous)}
          caseLayers={workCaseLayers}
          onHoverLayer={(index, layer) =>
            setHoveredLayer(layer ? { index, layer } : null)
          }
        />

        <div
          ref={vpRef}
          className={cn('wk-vp', !presence.isCollabOn && 'wk-vp--solo')}
          data-lenis-prevent
          onClick={handleCanvasClick}
        >
          <div
            ref={worldRef}
            className="wk-world"
            style={{ width: WORK_WORLD.w, height: WORK_WORLD.h }}
          >
            {workSections.map((section, sectionIndex) => (
              <div
                key={section.label}
                className="wk-section"
                data-section={sectionIndex}
                onPointerDown={event =>
                  handleSectionPointerDown(event, sectionIndex)
                }
                style={{
                  left: section.x + (offsets[section.label]?.x ?? 0),
                  top: section.y + (offsets[section.label]?.y ?? 0),
                  width: section.w,
                  height: section.h
                }}
              >
                <span className="wk-section__label">
                  <Frame aria-hidden="true" />
                  {section.label}
                </span>
              </div>
            ))}

            <svg
              className="wk-links"
              width={WORK_WORLD.w}
              height={WORK_WORLD.h}
              aria-hidden="true"
            >
              {workLinks.map(link => {
                const path = linkPath(cases, link.from, link.to, link.side);
                return (
                  <g key={`${link.from}-${link.to}`}>
                    <circle cx={path.start.x} cy={path.start.y} r="4" />
                    <path className="wk-links__line" d={path.d} />
                    <path className="wk-links__head" d={path.head} />
                  </g>
                );
              })}
            </svg>

            <WorkAboutFrame item={about} onClick={handleAboutClick} />

            {cases.map((entry, index) => (
              <WorkFrame key={entry.slug} {...frameProps(index)} />
            ))}

            {collaborators.map((person, index) => (
              <div
                key={person.id}
                ref={element => {
                  presence.cursorRefs.current[index] = element;
                }}
                className="wk-peer"
                style={{ '--cc': person.color } as CSSProperties}
                aria-hidden="true"
              >
                <div className="wk-peer__inner">
                  <svg viewBox="0 0 16 16">
                    <path d="M1 1 L14 7 L8 8.5 L6 15 Z" fill={person.color} />
                  </svg>
                  <span>{person.name}</span>
                  <em
                    className={cn(
                      (presence.bubbles[index] || presence.typing[index]) &&
                        'wk-peer__bubble--on',
                      presence.typing[index] && 'wk-peer__bubble--typing'
                    )}
                  >
                    {presence.typing[index] ? '' : presence.bubbles[index]}
                  </em>
                </div>
              </div>
            ))}

            {presence.pins.map(pin => (
              <div
                key={pin.id}
                className="wk-pin"
                style={{ left: pin.x, top: pin.y }}
                data-wk-ui
              >
                <span className="wk-pin__dot">{copy.you}</span>
                {pin.text === undefined ? (
                  <span className="wk-pin__pop">
                    <input
                      type="text"
                      maxLength={60}
                      autoFocus
                      placeholder={copy.commentPlaceholder}
                      aria-label={copy.commentLabel}
                      onKeyDown={event => {
                        event.stopPropagation();
                        const value = event.currentTarget.value.trim();
                        if (event.key === 'Escape') presence.removePin(pin.id);
                        if (event.key === 'Enter' && value) {
                          presence.commitPin(pin.id, value);
                          showToast(copy.toasts.commentPublished);
                        }
                      }}
                    />
                  </span>
                ) : (
                  <span className="wk-pin__text">{pin.text}</span>
                )}
              </div>
            ))}

            {presence.gaps.map(gap => (
              <div
                key={gap.id}
                className={cn(
                  'wk-gap',
                  gap.side === 'h' ? 'wk-gap--h' : 'wk-gap--v'
                )}
                style={
                  gap.side === 'h'
                    ? { left: gap.x, top: gap.y, width: gap.length }
                    : { left: gap.x, top: gap.y, height: gap.length }
                }
              >
                <b>{Math.round(gap.length)}</b>
              </div>
            ))}
          </div>

          {/* Abajo, en una fila: las herramientas y el prompt */}
          <div className="wk-dock" data-wk-ui>
            <WorkPromptBar
              copy={copy}
              item={item}
              typed={generation.typed}
              button={generation.button}
              progress={generation.progress}
              isActive={generation.phase !== 'idle'}
              overrideText={
                generation.isCascading ? copy.cascadePrompt : undefined
              }
              onOpen={handleOpen}
              onSuggest={handleSuggest}
              className="wk-prompt--canvas"
            />
          </div>

          {/* La ficha del caso: entra desde la derecha mientras la cámara se
              acerca al frame. «Ver caso» (aquí, en el prompt o un segundo
              clic al frame) termina el zoom y lo abre */}
          {sheet.shown && (
            <WorkSpecs
              copy={copy}
              cases={cases}
              item={sheet.shown}
              phase={sheet.isLeaving ? 'ready' : generation.phase}
              progress={generation.progress}
              onSelect={generation.select}
              onDiscard={generation.cancel}
              onOpen={handleOpen}
              onLocate={handleLocate}
              onCopy={handleCopy}
              hasOpenButton={false}
              isSheet
              className={cn(
                'wk-specs--drawer',
                sheet.isLeaving && 'wk-specs--leaving'
              )}
            />
          )}
        </div>
      </div>

      {/* Celular: los casos en lista, el prompt fijo abajo y las specs */}
      <div className="wk-mobile">
        <p className="wk-mobile__hint">{copy.mobileHint}</p>
        <ul className="wk-mobile__list">
          <li>
            <WorkAboutFrame item={workAbout} isInList />
          </li>
          {cases.map((entry, index) => (
            <li key={entry.slug}>
              <WorkFrame {...frameProps(index)} isInList />
              {item && generation.selected === index && (
                <WorkSpecs
                  copy={copy}
                  cases={cases}
                  item={item}
                  phase={generation.phase}
                  progress={generation.progress}
                  onSelect={generation.select}
                  onDiscard={generation.cancel}
                  onOpen={handleOpen}
                  onLocate={() => undefined}
                  onCopy={handleCopy}
                  className="wk-specs--inline"
                />
              )}
            </li>
          ))}
        </ul>
        <WorkPromptBar
          copy={copy}
          item={item}
          typed={generation.typed}
          button={generation.button}
          progress={generation.progress}
          isActive={generation.phase !== 'idle'}
          overrideText={generation.isCascading ? copy.cascadePrompt : undefined}
          onOpen={handleOpen}
          className="wk-prompt--mobile"
        />
      </div>

      <div
        ref={crossRef}
        className="wk-cross"
        data-on="false"
        aria-hidden="true"
      >
        <svg className="wk-cross__arrow" viewBox="0 0 16 16">
          <path d="M1 1 L14 7 L8 8.5 L6 15 Z" />
        </svg>
        {chatState === 'closed' ? (
          <span className="wk-cross__me">{copy.you}</span>
        ) : (
          <span
            className={cn(
              'wk-chat',
              chatState !== 'typing' && 'wk-chat--sent',
              chatState === 'fading' && 'wk-chat--fading'
            )}
          >
            {chatState === 'typing' ? (
              <input
                // Al abrir con «/», se escribe de una vez
                autoFocus
                className="wk-chat__input"
                value={chatText}
                maxLength={WORK_CHAT_MAX}
                // La burbuja crece con lo que se escribe
                size={
                  Math.max(chatText.length, copy.chatPlaceholder.length) + 1
                }
                placeholder={copy.chatPlaceholder}
                aria-label={copy.chatPlaceholder}
                onChange={event => typeChat(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter') sendChat();
                  if (event.key === 'Escape') closeChat();
                }}
                onBlur={() => (chatText.trim() ? sendChat() : closeChat())}
              />
            ) : (
              chatText
            )}
          </span>
        )}
      </div>

      <div className={cn('wk-toast', toast && 'wk-toast--on')} role="status">
        {toast}
      </div>
    </div>
  );
}
