import {
  ArrowUpRight,
  Check,
  Component,
  Monitor,
  Smartphone,
  Tablet,
  X
} from 'lucide-react';
import { useState } from 'react';

import { WorkFrameArt } from '@/components/atoms/work-frame-art';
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
  className?: string;
};

const DEVICE_ICONS: Record<WorkDevice, typeof Monitor> = {
  desktop: Monitor,
  tablet: Tablet,
  mobile: Smartphone
};

// Hasta qué punto de la generación cada fila sigue en esqueleto
const ROW_AT = [0.05, 0.15, 0.3, 0.45, 0.58, 0.68, 0.8, 0.92];

// Panel derecho. Sin caso elegido: el caso más reciente, cifras del
// portafolio y atajos. Al generar un caso, sus specs aparecen fila por fila
// (esqueletos que se llenan) y abajo queda «Abrir caso».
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
  className
}: WorkSpecsProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const featuredIndex = cases.findIndex(entry => entry.isFeatured);
  const featured = cases[featuredIndex];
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
    >
      <div className="wk-specs__head">
        <span>{isIdle ? copy.panel.summaryTitle : copy.panel.specsTitle}</span>
        <span className="wk-specs__count">
          {item ? `${item.number} ${copy.panel.of}` : copy.casesCount}
        </span>
        {!isIdle && (
          <button
            type="button"
            className="wk-specs__discard"
            aria-label={copy.panel.discard}
            onClick={onDiscard}
          >
            <X aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="wk-specs__body">
        {isIdle || !item ? (
          <div className="wk-specs__idle">
            {featured && (
              <div className="wk-specs__featured">
                <div className="wk-specs__featured-art">
                  <span className="wk-specs__tag">
                    {copy.panel.featuredTag}
                  </span>
                  {featured.kind === 'app' ? (
                    <span className="wk-specs__phone">
                      <WorkFrameArt item={featured} />
                    </span>
                  ) : (
                    <WorkFrameArt item={featured} />
                  )}
                </div>
                <div className="wk-specs__featured-meta">
                  <div>
                    <small>{featured.category}</small>
                    <b>{featured.name}</b>
                  </div>
                  <button
                    type="button"
                    className="wk-specs__go"
                    aria-label={`${copy.generate} ${featured.name}`}
                    onClick={() => onSelect(featuredIndex)}
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
            <div className="wk-specs__stats">
              {copy.panel.stats.map(stat => (
                <div key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="wk-specs__legend">
              {copy.panel.shortcuts.map(shortcut => (
                <span key={shortcut.key}>
                  <kbd>{shortcut.key}</kbd>
                  {shortcut.label}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="wk-specs__list">
            <div className={rowClass(0)}>
              <div
                className={cn(
                  'wk-specs__thumb',
                  item.kind === 'app' && 'wk-specs__thumb--phone'
                )}
              >
                {item.kind === 'app' ? (
                  <span className="wk-specs__phone">
                    <WorkFrameArt item={item} />
                  </span>
                ) : (
                  <WorkFrameArt item={item} />
                )}
                <span className="wk-specs__chip">{item.category}</span>
              </div>
            </div>
            <div className={cn(rowClass(1), 'wk-specs__title')}>
              <small>
                {copy.panel.eyebrow} {item.number} · {item.type}
              </small>
              <h3>{item.name}</h3>
            </div>
            {item.metric && (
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
                {(['desktop', 'tablet', 'mobile'] as const).map(device => {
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
            <div className={rowClass(5)}>
              <p className="wk-specs__label">{copy.panel.problemTitle}</p>
              <p className="wk-specs__idea">{item.summary}</p>
            </div>
            <div className={rowClass(6)}>
              <p className="wk-specs__label">
                {copy.panel.componentsTitle}
                <span>{copy.panel.componentsHint}</span>
              </p>
              <div className="wk-specs__components">
                {workComponents[item.kind].map(entry => (
                  <button
                    key={entry.part}
                    type="button"
                    onPointerEnter={() => onLocate(entry.part)}
                    onPointerLeave={() => onLocate(null)}
                    onFocus={() => onLocate(entry.part)}
                    onBlur={() => onLocate(null)}
                  >
                    <Component aria-hidden="true" />
                    {entry.label}
                    <em>{copy.panel.locate}</em>
                  </button>
                ))}
              </div>
            </div>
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
          </div>
        )}
      </div>

      {!isIdle && (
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
