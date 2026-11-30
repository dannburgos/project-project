import type { CSSProperties } from 'react';

import { WorkFrameArt } from '@/components/atoms/work-frame-art';
import type { WorkCase, WorkWireBlock } from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

// La captura del hero que se ve en el frame: en celular para las apps y en
// escritorio para la web y el sistema de diseño
export function getHeroShot(item: WorkCase) {
  if (!item.hero) return null;
  return item.kind === 'app' ? item.hero.mobile : item.hero.desktop;
}

type WorkHeroShotProps = {
  item: WorkCase;
  className?: string;
};

// El hero real del caso en miniatura
export function WorkHeroShot({ item, className }: WorkHeroShotProps) {
  const src = getHeroShot(item);
  if (!src) return null;
  return (
    <img
      className={cn('wk-hero-shot', className)}
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

type WorkHeroWireProps = {
  blocks: readonly WorkWireBlock[];
};

// El mismo hero en wireframe: cajas grises con su estructura real
export function WorkHeroWire({ blocks }: WorkHeroWireProps) {
  return (
    <span className="wk-wire" aria-hidden="true">
      {blocks.map((block, index) => (
        <i
          key={index}
          className={cn(
            'wk-wire__block',
            block.tone === 'title' && 'wk-wire__block--title',
            block.tone === 'text' && 'wk-wire__block--text',
            block.tone === 'image' && 'wk-wire__block--image',
            block.tone === 'ui' && 'wk-wire__block--ui',
            block.tone === 'dot' && 'wk-wire__block--dot',
            block.tone === 'panel' && 'wk-wire__block--panel'
          )}
          style={
            {
              left: `${block.x}%`,
              top: `${block.y}%`,
              width: `${block.w}%`,
              height: `${block.h}%`
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}

type WorkCaseCoverProps = {
  item: WorkCase;
};

// La portada del caso donde haga falta en pequeño (specs, prompt): el hero
// real si existe; si no, la ilustración del frame
export function WorkCaseCover({ item }: WorkCaseCoverProps) {
  return item.hero ? (
    <WorkHeroShot item={item} />
  ) : (
    <WorkFrameArt item={item} />
  );
}

export type WorkHeroPiece = {
  label: string;
  // Caja que encierra todos los bloques de la pieza, en % del frame
  box: { x: number; y: number; w: number; h: number };
};

// Las piezas con nombre del hero, para «Componentes» y para ubicarlas
export function getHeroPieces(item: WorkCase): WorkHeroPiece[] {
  const pieces = new Map<string, WorkHeroPiece['box']>();
  item.hero?.wireframe.forEach(block => {
    if (!block.component) return;
    const box = pieces.get(block.component);
    if (!box) {
      pieces.set(block.component, {
        x: block.x,
        y: block.y,
        w: block.w,
        h: block.h
      });
      return;
    }
    const right = Math.max(box.x + box.w, block.x + block.w);
    const bottom = Math.max(box.y + box.h, block.y + block.h);
    box.x = Math.min(box.x, block.x);
    box.y = Math.min(box.y, block.y);
    box.w = right - box.x;
    box.h = bottom - box.y;
  });
  return [...pieces].map(([label, box]) => ({ label, box }));
}
