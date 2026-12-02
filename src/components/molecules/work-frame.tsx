import { Lock, Monitor, Smartphone } from 'lucide-react';
import type { CSSProperties } from 'react';

import { WorkFrameArt } from '@/components/atoms/work-frame-art';
import {
  WorkHeroShot,
  WorkHeroWire,
  type WorkHeroPiece
} from '@/components/atoms/work-hero';
import type { WorkCase } from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

type WorkFramePeer = { name: string; color: string };

type WorkFrameProps = {
  item: WorkCase;
  index: number;
  dims: string;
  draftLabel: string;
  ariaLabel: string;
  isSelected: boolean;
  isHot: boolean;
  isSeen: boolean;
  // Con la portada real ya a la vista (sin wireframe)
  isRevealed: boolean;
  isWorking: boolean;
  isRendering: boolean;
  isHidden: boolean;
  isLocked: boolean;
  isShaking: boolean;
  peer: WorkFramePeer | null;
  // La pieza del hero señalada desde «Componentes»
  located?: WorkHeroPiece | null;
  // La capa por la que pasa el cursor en el panel de Capas
  part?: WorkHeroPiece | null;
  // En la lista del celular el frame no se ubica en el lienzo
  isInList?: boolean;
  onSelect: (index: number) => void;
  onHover: (index: number | null) => void;
};

// Un caso como frame del archivo: su etiqueta encima, la ilustración con el
// borrador en gris que se disuelve al generarlo, las manijas y medidas de
// selección, el aviso de quién lo está mirando y el check de «visto».
export function WorkFrame({
  item,
  index,
  dims,
  draftLabel,
  ariaLabel,
  isSelected,
  isHot,
  isSeen,
  isRevealed,
  isWorking,
  isRendering,
  isHidden,
  isLocked,
  isShaking,
  peer,
  located = null,
  part = null,
  isInList = false,
  onSelect,
  onHover
}: WorkFrameProps) {
  const isPhone = item.kind === 'app';
  const DeviceIcon = isPhone ? Smartphone : Monitor;
  const peerColor = { '--pc': peer?.color ?? 'transparent' } as CSSProperties;
  const box: CSSProperties = isInList
    ? peerColor
    : {
        left: item.frame.x,
        top: item.frame.y,
        width: item.frame.w,
        height: item.frame.h,
        ...peerColor
      };

  return (
    <button
      type="button"
      className={cn(
        'wk-frame',
        isPhone && 'wk-frame--phone',
        isInList && 'wk-frame--list',
        isSelected && 'wk-frame--selected',
        isHot && 'wk-frame--hot',
        isSeen && 'wk-frame--seen',
        isRevealed && 'wk-frame--revealed',
        isWorking && 'wk-frame--working',
        isRendering && 'wk-frame--rendering',
        isHidden && 'wk-frame--hidden',
        isLocked && 'wk-frame--locked',
        isShaking && 'wk-frame--shake',
        peer && 'wk-frame--peered'
      )}
      style={box}
      data-frame={index}
      aria-label={ariaLabel}
      onClick={() => onSelect(index)}
      onPointerEnter={() => onHover(index)}
      onPointerLeave={() => onHover(null)}
    >
      <span className="wk-frame__label">
        <DeviceIcon aria-hidden="true" />
        <span className="wk-frame__name">
          <b>{item.number}</b> {item.name}
        </span>
        <em>{item.category}</em>
      </span>
      <span className="wk-frame__stage">
        <span className="wk-frame__fb">
          {item.hero ? (
            <WorkHeroShot item={item} />
          ) : (
            <WorkFrameArt item={item} />
          )}
          <span className="wk-frame__draft">
            {item.hero ? (
              <WorkHeroWire blocks={item.hero.wireframe} />
            ) : (
              <WorkFrameArt item={item} isDraft />
            )}
            <span className="wk-frame__tag">
              <i />
              {draftLabel}
            </span>
          </span>
          <i className="wk-frame__scan" />
          {Array.from({ length: 10 }, (_, pixel) => (
            <i key={pixel} className="wk-frame__px" />
          ))}
          {located && (
            <span
              className="wk-frame__locate"
              style={{
                left: `${located.box.x}%`,
                top: `${located.box.y}%`,
                width: `${located.box.w}%`,
                height: `${located.box.h}%`
              }}
            >
              <b>{located.label}</b>
            </span>
          )}
          {part && (
            <span
              key={part.label}
              className="wk-frame__part"
              style={{
                left: `${part.box.x}%`,
                top: `${part.box.y}%`,
                width: `${part.box.w}%`,
                height: `${part.box.h}%`
              }}
            >
              <b>{part.label}</b>
            </span>
          )}
        </span>
      </span>
      <span className="wk-frame__selection" />
      <span className="wk-frame__peer">
        <span>{peer?.name}</span>
      </span>
      {dims && <span className="wk-frame__dims">{dims}</span>}
      <span className="wk-frame__lock">
        <Lock aria-hidden="true" />
      </span>
    </button>
  );
}
