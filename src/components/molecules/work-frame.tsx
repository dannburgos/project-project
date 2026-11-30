import { Check, Lock, Monitor, Smartphone } from 'lucide-react';
import type { CSSProperties, PointerEvent } from 'react';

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
  badge?: string;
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
  // En la lista del celular el frame no se ubica en el lienzo
  isInList?: boolean;
  onSelect: (index: number) => void;
  onHover: (index: number | null) => void;
  onTilt: (event: PointerEvent<HTMLButtonElement>) => void;
  onTiltEnd: (event: PointerEvent<HTMLButtonElement>) => void;
};

// Un caso como frame del archivo: su etiqueta encima, la ilustración con el
// borrador en gris que se disuelve al generarlo, las manijas y medidas de
// selección, el aviso de quién lo está mirando y el check de «visto».
export function WorkFrame({
  item,
  index,
  dims,
  draftLabel,
  badge,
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
  isInList = false,
  onSelect,
  onHover,
  onTilt,
  onTiltEnd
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
      onPointerLeave={event => {
        onHover(null);
        onTiltEnd(event);
      }}
      onPointerMove={onTilt}
    >
      <span className="wk-frame__label">
        <DeviceIcon aria-hidden="true" />
        <b>{item.number}</b>
        {item.name}
        {badge && <span className="wk-frame__badge">{badge}</span>}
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
          <span className="wk-frame__measure wk-frame__measure--h">
            <i />
            <b>24</b>
          </span>
          <span className="wk-frame__measure wk-frame__measure--v">
            <i />
            <b>16</b>
          </span>
          <span className="wk-frame__measure wk-frame__measure--w">
            <i />
            <b>{isPhone ? '358' : '1392'}</b>
          </span>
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
          <span className="wk-frame__seen">
            <Check aria-hidden="true" />
          </span>
        </span>
      </span>
      <span className="wk-frame__selection" />
      <span className="wk-frame__peer">
        <span>{peer?.name}</span>
      </span>
      <i className="wk-frame__handle wk-frame__handle--a" />
      <i className="wk-frame__handle wk-frame__handle--b" />
      <i className="wk-frame__handle wk-frame__handle--c" />
      <i className="wk-frame__handle wk-frame__handle--d" />
      <span className="wk-frame__dims">{dims}</span>
      <span className="wk-frame__lock">
        <Lock aria-hidden="true" />
      </span>
    </button>
  );
}
