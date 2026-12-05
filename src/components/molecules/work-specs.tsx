import {
  ArrowUpRight,
  Check,
  Component,
  Monitor,
  Smartphone,
  X
} from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { WorkCaseCover, getHeroPieces } from '@/components/atoms/work-hero';
import type { WorkPanelTab } from '@/components/molecules/work-panel-bar';
import { WorkPagePanel } from '@/components/molecules/work-page-panel';
import { WorkPrototypePanel } from '@/components/molecules/work-prototype-panel';
import { workComponents } from '@/content/work-canvas';
import type {
  WorkCanvasCopy,
  WorkCase,
  WorkDevice
} from '@/content/work-canvas.types';
import { useWorkCountUp } from '@/hooks/use-work-count-up';
import type { WorkPhase } from '@/hooks/use-work-generation';
import { cn } from '@/lib/utils';

type WorkSpecsProps = {
  copy: WorkCanvasCopy;
  cases: readonly WorkCase[];
  item: WorkCase | null;
  phase: WorkPhase;
  progress: number;
  onSelect: (index: number) => void;
  onDiscard: () => void;
  onOpen: () => void;
  onLocate: (part: string | null) => void;
  onCopy: (hex: string) => void;
  // Barra de arriba al estilo de Figma (solo en el panel de escritorio)
  toolbar?: ReactNode;
  tab?: WorkPanelTab;
  // En escritorio el caso se abre desde el prompt («Ver caso») o con un
  // segundo clic al frame, así que la ficha no repite el botón
  hasOpenButton?: boolean;
  // Ficha técnica corta (escritorio): sin nombre ni número arriba, sin la
  // línea «Caso 02 · …» y sin componentes; solo lo esencial del caso
  isSheet?: boolean;
  className?: string;
};

const DEVICE_ICONS: Record<WorkDevice, typeof Monitor> = {
  desktop: Monitor,
  mobile: Smartphone
};

// Hasta qué punto de la generación cada fila sigue en esqueleto
const ROW_AT = [0.05, 0.15, 0.3, 0.45, 0.58, 0.68, 0.8, 0.92];

// Specs de un caso. En escritorio son la respuesta del prompt (flotan encima
// de la barra); en el celular van debajo del caso tocado. Abajo, «Abrir
// caso»; en la pestaña Prototipo, el prototipo navegable del caso. Sin caso,
// muestra la «página» del archivo.
export function WorkSpecs({
  copy,
  cases,
  item,
  phase,
  progress,
  onSelect,
  onDiscard,
  onOpen,
  onLocate,
  onCopy,
  toolbar,
  tab = 'design',
  hasOpenButton = true,
  isSheet = false,
  className
}: WorkSpecsProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const isIdle = phase === 'idle' || !item;
  const rowClass = (row: number) =>
    cn(
      'wk-specs__row',
      phase === 'gen' && progress < ROW_AT[row] && 'wk-specs__row--skeleton'
    );
  const metric = useWorkCountUp(
    item?.metric?.value ?? '',
    phase !== 'idle' && progress >= ROW_AT[2]
  );

  const handleCopy = (hex: string) => {
    onCopy(hex);
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1300);
  };

  return (
    <aside
      className={cn('wk-specs', className)}
      data-state={isIdle ? 'idle' : phase}
      aria-label={copy.panel.specsTitle}
      data-wk-ui
      data-wk-scroll
    >
      {toolbar}
      {!isIdle && item && (
        <div
          className={cn('wk-specs__head', isSheet && 'wk-specs__head--sheet')}
        >
          {isSheet && <h3 className="wk-specs__sheet-title">{item.name}</h3>}
          {!isSheet && (
            <>
              <span>{item.name}</span>
              <span className="wk-specs__count">
                {item.number} {copy.panel.of}
              </span>
            </>
          )}
          <button
            type="button"
            className="wk-specs__discard"
            aria-label={copy.panel.discard}
            onClick={onDiscard}
          >
            <X aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="wk-specs__body">
        {tab === 'prototype' ? (
          <WorkPrototypePanel copy={copy.file} item={isIdle ? null : item} />
        ) : isIdle || !item ? (
          <WorkPagePanel
            copy={copy}
            cases={cases}
            onSelect={onSelect}
            onCopy={onCopy}
          />
        ) : (
          <div className="wk-specs__list">
            {/* En la ficha la categoría va bajo el título, antes de la imagen */}
            {isSheet && (
              <span className="wk-specs__chip wk-specs__chip--inline">
                {item.category}
              </span>
            )}
            <div className={rowClass(0)}>
              <div
                className={cn(
                  'wk-specs__thumb',
                  item.kind === 'app' && 'wk-specs__thumb--phone'
                )}
              >
                {item.kind === 'app' ? (
                  <span className="wk-specs__phone">
                    <WorkCaseCover item={item} />
                  </span>
                ) : (
                  <WorkCaseCover item={item} />
                )}
                {!isSheet && (
                  <span className="wk-specs__chip">{item.category}</span>
                )}
              </div>
            </div>
            {/* En la ficha el título va arriba, junto a la ✕ */}
            {!isSheet && (
              <div className={cn(rowClass(1), 'wk-specs__title')}>
                <small>
                  {copy.panel.eyebrow} {item.number} · {item.type}
                </small>
                <h3>{item.name}</h3>
              </div>
            )}
            {/* La ficha es igual para todos los casos: título, portada,
                datos, dispositivos y lo que vas a encontrar */}
            {!isSheet && item.metric && (
              <div className={cn(rowClass(2), 'wk-specs__metric')}>
                <b>{metric}</b>
                <span>{item.metric.label}</span>
              </div>
            )}
            <div className={rowClass(3)}>
              <dl className="wk-specs__meta">
                <div>
                  <dt>{copy.panel.meta.role}</dt>
                  <dd>{item.role}</dd>
                </div>
                <div>
                  <dt>{copy.panel.meta.type}</dt>
                  <dd>{item.type}</dd>
                </div>
                <div>
                  <dt>{copy.panel.meta.platform}</dt>
                  <dd>{item.platform}</dd>
                </div>
                <div>
                  <dt>{copy.panel.meta.category}</dt>
                  <dd>{item.category}</dd>
                </div>
              </dl>
            </div>
            <div className={rowClass(4)}>
              <p className="wk-specs__label">{copy.panel.devicesTitle}</p>
              <ul className="wk-specs__devices">
                {(['desktop', 'mobile'] as const).map(device => {
                  const Icon = DEVICE_ICONS[device];
                  return (
                    <li
                      key={device}
                      className={cn(
                        'wk-specs__device',
                        !item.devices.includes(device) &&
                          'wk-specs__device--off'
                      )}
                    >
                      <Icon aria-hidden="true" />
                      {copy.panel.devices[device]}
                    </li>
                  );
                })}
              </ul>
            </div>
            {!isSheet && (
              <div className={rowClass(5)}>
                <p className="wk-specs__label">{copy.panel.problemTitle}</p>
                <p className="wk-specs__idea">{item.summary}</p>
              </div>
            )}
            {item.chapters.length > 0 && (
              <div className={rowClass(5)}>
                <p className="wk-specs__label">{copy.panel.chaptersTitle}</p>
                <ol className="wk-specs__chapters">
                  {item.chapters.map((chapter, index) => (
                    <li key={chapter}>
                      <b>{String(index + 1).padStart(2, '0')}</b>
                      {chapter}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {!isSheet && (
              <div className={rowClass(6)}>
                <p className="wk-specs__label">
                  {copy.panel.componentsTitle}
                  <span>{copy.panel.componentsHint}</span>
                </p>
                <div className="wk-specs__components">
                  {(item.hero
                    ? getHeroPieces(item).map(piece => ({
                        key: piece.label,
                        label: piece.label
                      }))
                    : workComponents[item.kind].map(entry => ({
                        key: entry.part,
                        label: entry.label
                      }))
                  ).map(entry => (
                    <button
                      key={entry.key}
                      type="button"
                      onPointerEnter={() => onLocate(entry.key)}
                      onPointerLeave={() => onLocate(null)}
                      onFocus={() => onLocate(entry.key)}
                      onBlur={() => onLocate(null)}
                    >
                      <Component aria-hidden="true" />
                      {entry.label}
                      <em>{copy.panel.locate}</em>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {!isSheet && (
              <div className={rowClass(7)}>
                <p className="wk-specs__label">
                  {copy.panel.tokensTitle}
                  <span>{copy.panel.tokensHint}</span>
                </p>
                <div className="wk-specs__tokens">
                  {item.colors.map(swatch => (
                    <button
                      key={swatch.hex}
                      type="button"
                      aria-label={`${copy.panel.copied} ${swatch.hex}`}
                      className={cn(
                        copiedHex === swatch.hex && 'wk-specs__token--copied'
                      )}
                      onClick={() => handleCopy(swatch.hex)}
                    >
                      <i style={{ background: swatch.hex }}>
                        <Check aria-hidden="true" />
                      </i>
                      <span>
                        {swatch.name}
                        <br />
                        {swatch.hex}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {!isIdle && hasOpenButton && (
        <div className="wk-specs__foot">
          <button
            type="button"
            className="wk-specs__open"
            disabled={phase !== 'ready'}
            onClick={onOpen}
          >
            <span>{copy.panel.open}</span>
            <kbd>{copy.panel.openKey}</kbd>
            <span className="wk-specs__open-arrow">
              <ArrowUpRight aria-hidden="true" />
            </span>
          </button>
        </div>
      )}
    </aside>
  );
}
