'use client';

import { Frame } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent
} from 'react';

import { getHeroPieces } from '@/components/atoms/work-hero';
import { WorkAboutFrame } from '@/components/molecules/work-about-frame';
import { WorkFrame } from '@/components/molecules/work-frame';
import { WorkPagePanel } from '@/components/molecules/work-page-panel';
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
  workCases as cases,
  workCollaborators as collaborators,
  workLinks,
  workSections
} from '@/content/work-canvas';
import { useWorkCamera, type WorkTool } from '@/hooks/use-work-camera';
import { WORK_CHAT_MAX, useWorkCursorChat } from '@/hooks/use-work-cursor-chat';
import { useWorkGeneration } from '@/hooks/use-work-generation';
import { useWorkPresence } from '@/hooks/use-work-presence';
import { useWorkShortcuts } from '@/hooks/use-work-shortcuts';
import { cn } from '@/lib/utils';
import { playReturnTransition } from '@/lib/work-open-transition';
import {
  clearWorkReturn,
  getWorkRevealed,
  getWorkSeen,
  hasWorkCascaded,
  markWorkCascaded,
  peekWorkReturn,
  saveWorkCamera,
  saveWorkRevealed,
  saveWorkSeen
} from '@/lib/work-session';

// Escala del minimapa: 156 px de ancho para todo el mundo
// Lo que dura el zoom out al volver de un caso
const RETURN_MS = 1100;

// Espera antes de la cascada de entrada: que la cámara termine de llegar
const CASCADE_DELAY_MS = 800;

const MINI_SCALE = 116 / WORK_WORLD.w;

// Lo que ocupa a la izquierda el panel de Capas (abierto o plegado), para
// que la cámara deje los frames en el espacio libre. Va a la par con .wk-layers
// en work-canvas.css (12 + 236 + 16, y plegado solo su margen)
const LAYERS_SPACE = 264;
const COLLAPSED_LAYERS_SPACE = 16;

// Ana y Leo también pasan por «Sobre mí» e invitan a verlo
const PRESENCE_STOPS = [workAbout];

// Curva de una conexión entre dos frames, con su punto de salida y su flecha
function linkPath(from: number, to: number, side: 'r' | 'b') {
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
  const miniViewRef = useRef<HTMLElement>(null);
  const [tool, setTool] = useState<WorkTool>('move');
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
    miniViewRef,
    miniScale: MINI_SCALE,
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

  const getChipSlot = useCallback(() => {
    const slots =
      rootRef.current?.querySelectorAll<HTMLElement>('[data-chip-slot]');
    return (
      Array.from(slots ?? []).find(slot => slot.offsetParent !== null) ?? null
    );
  }, []);

  const [isBusy, setIsBusy] = useState(false);
  // La pieza del hero que se señala desde «Componentes»
  const [located, setLocated] = useState<string | null>(null);
  const presence = useWorkPresence({
    vpRef,
    cases,
    extraStops: PRESENCE_STOPS,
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
    getChipSlot,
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
    if (!returning || hasReturned.current) return;
    hasReturned.current = true;
    clearWorkReturn();
    const index = cases.findIndex(entry => entry.slug === returning.slug);
    const entry = cases[index];
    const screen = getFrame(index)?.querySelector<HTMLElement>('.wk-frame__fb');
    const hero = entry?.hero;
    if (!hero || !screen) return;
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
  }, [returning, getFrame, jumpTo, getZoomInto, restore]);
  const item = generation.selected !== null ? cases[generation.selected] : null;

  // Al ver los siete casos, un agradecimiento
  useEffect(() => {
    if (seen.length !== cases.length) return;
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

  // ▶ del panel: presenta el caso elegido o, si no hay, el destacado
  const handlePresent = () => {
    const featuredIndex = cases.findIndex(entry => entry.isFeatured);
    const index = generation.selected ?? featuredIndex;
    if (index >= 0) void generation.open(index);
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
    const dims = isSeen
      ? copy.ready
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
      badge: entry.isFeatured
        ? copy.featured
        : entry.isInProgress
          ? copy.inProgress
          : undefined,
      ariaLabel: `${copy.promptVerb} ${entry.number}: ${entry.name}, ${entry.category}`,
      located:
        generation.selected === index && located
          ? (getHeroPieces(entry).find(piece => piece.label === located) ??
            null)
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
        seenCount={seen.length}
        total={cases.length}
        isCollabOn={presence.isCollabOn}
        onToggleCollab={handleToggleCollab}
        onChat={openChat}
      />

      <div className="wk__main">
        <WorkLayers
          cases={cases}
          copy={copy}
          selected={generation.selected}
          hot={presence.hot}
          seen={seen}
          working={generation.phase === 'gen' ? generation.selected : null}
          progress={generation.progress}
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
          footer={
            <div
              className="wk-mini"
              aria-hidden="true"
              data-wk-ui
              onPointerDown={event => {
                const map = event.currentTarget.querySelector('.wk-mini__map');
                const box = map?.getBoundingClientRect();
                if (!box) return;
                const go = (clientX: number, clientY: number) =>
                  camera.goToMini(
                    (clientX - box.left) / MINI_SCALE,
                    (clientY - box.top) / MINI_SCALE
                  );
                go(event.clientX, event.clientY);
                const target = event.currentTarget;
                target.setPointerCapture(event.pointerId);
                const handleMove = (moveEvent: globalThis.PointerEvent) =>
                  go(moveEvent.clientX, moveEvent.clientY);
                target.addEventListener('pointermove', handleMove);
                target.addEventListener(
                  'pointerup',
                  () => target.removeEventListener('pointermove', handleMove),
                  { once: true }
                );
              }}
            >
              <div
                className="wk-mini__map"
                style={{
                  width: WORK_WORLD.w * MINI_SCALE,
                  height: WORK_WORLD.h * MINI_SCALE
                }}
              >
                {cases.map((entry, index) => (
                  <i
                    key={entry.slug}
                    className={cn(
                      'wk-mini__frame',
                      seen.includes(index) && 'wk-mini__frame--seen',
                      generation.selected === index &&
                        'wk-mini__frame--selected',
                      hidden.includes(index) && 'wk-mini__frame--hidden'
                    )}
                    style={{
                      left: entry.frame.x * MINI_SCALE,
                      top: entry.frame.y * MINI_SCALE,
                      width: entry.frame.w * MINI_SCALE,
                      height: entry.frame.h * MINI_SCALE
                    }}
                  />
                ))}
                <i
                  className="wk-mini__frame"
                  style={{
                    left: workAbout.frame.x * MINI_SCALE,
                    top: workAbout.frame.y * MINI_SCALE,
                    width: workAbout.frame.w * MINI_SCALE,
                    height: workAbout.frame.h * MINI_SCALE
                  }}
                />
                <i ref={miniViewRef} className="wk-mini__view" />
              </div>
              <small>{copy.minimap}</small>
            </div>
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
            {workSections.map(section => (
              <div
                key={section.label}
                className="wk-section"
                style={{
                  left: section.x,
                  top: section.y,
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
                const path = linkPath(link.from, link.to, link.side);
                return (
                  <g key={`${link.from}-${link.to}`}>
                    <circle cx={path.start.x} cy={path.start.y} r="4" />
                    <path className="wk-links__line" d={path.d} />
                    <path className="wk-links__head" d={path.head} />
                  </g>
                );
              })}
            </svg>

            <WorkAboutFrame item={workAbout} onClick={handleAboutClick} />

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
            <WorkToolbar copy={copy.tools} tool={tool} onTool={setTool} />
            <WorkPromptBar
              copy={copy}
              item={item}
              typed={generation.typed}
              hasChip={generation.hasChip}
              button={generation.button}
              progress={generation.progress}
              isActive={generation.phase !== 'idle'}
              overrideText={
                generation.isCascading ? copy.cascadePrompt : undefined
              }
              onOpen={handleOpen}
              className="wk-prompt--canvas"
            />
          </div>

          {/* La ficha del caso: entra desde la derecha mientras la cámara se
              acerca al frame. «Ver caso» (aquí, en el prompt o un segundo
              clic al frame) termina el zoom y lo abre */}
          {item && generation.phase !== 'idle' && (
            <WorkSpecs
              copy={copy}
              cases={cases}
              item={item}
              phase={generation.phase}
              progress={generation.progress}
              onSelect={generation.select}
              onDiscard={generation.cancel}
              onOpen={handleOpen}
              onLocate={handleLocate}
              onCopy={handleCopy}
              hasOpenButton={false}
              isSheet
              className="wk-specs--drawer"
            />
          )}

          <WorkPanelBar
            copy={copy.file}
            zoom={camera.zoom}
            onPresent={handlePresent}
            onZoomIn={() => camera.zoomBy(1.2)}
            onZoomOut={() => camera.zoomBy(1 / 1.2)}
            onFit={() => void camera.fit()}
            fileMenu={
              <WorkPagePanel
                copy={copy}
                cases={cases}
                onSelect={index => {
                  void camera.panTo(cases[index].frame);
                  generation.select(index);
                }}
                onCopy={handleCopy}
              />
            }
          />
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
          hasChip={generation.hasChip}
          button={generation.button}
          progress={generation.progress}
          isActive={generation.phase !== 'idle'}
          overrideText={generation.isCascading ? copy.cascadePrompt : undefined}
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
